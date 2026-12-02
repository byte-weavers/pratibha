/**
 * Run ONCE under the foundation's own Google account at script.google.com.
 * Creates three UNPUBLISHED Google Forms and ONE private response spreadsheet.
 * Optional createFreeEventTemplate creates an unpublished reusable template.
 * Review fields, privacy notice and responder permissions before publishing.
 * No triggers, emails, payments, or public data stores are created.
 * Do not share the master spreadsheet publicly.
 */
function createFoundationForms() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const props = PropertiesService.getScriptProperties();
    const specs = [
      {key:'volunteer_form',tab:'Volunteer Applications',title:'Pratibha Foundation — Volunteer application',
       questions:[
         ['text','Full name',true],['paragraph','Address',false],
         ['phone','Phone number',true],['text','Qualification',true],
         ['text','Current organisation (if applicable)',false],
         ['days','Available days',true],['paragraph','Skills and interests',true]
       ]},
      {key:'internship_form',tab:'Internship Applications',title:'Pratibha Foundation — Internship application',
       questions:[
         ['text','Full name',true],['paragraph','Address',false],
         ['phone','Phone number',true],['text','Qualification',true],
         ['text','University / institution',true],['text','Duration of internship',true],
         ['date','Preferred starting date',true]
       ]},
      {key:'contact_form',tab:'Contact Enquiries',title:'Pratibha Foundation — Contact enquiry',
       questions:[
         ['text','Full name',true],['email','Email address',true],
         ['phone','Phone number',false],['paragraph','Your enquiry',true]
       ]}
    ];
    const master=getResponseManager_(props);
    return createDraftForms_(specs,props,master);
  } finally {
    lock.releaseLock();
  }
}

/** Optional: create ONE unpublished generic template for free events only.
 * Duplicate it in Google Forms and customize each real event before publishing.
 * Do not publish the template itself or use it to collect a fee.
 */
function createFreeEventTemplate() {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    return createDraftForms_([{
      key:'free_event_template',title:'Pratibha Foundation — FREE EVENT REGISTRATION TEMPLATE (draft)',
      questions:[['text','Participant name',true],['text','Contact person / parent or guardian (if participant is a minor)',true],['email','Contact email address',true],['phone','Contact phone number',true]]
    }],PropertiesService.getScriptProperties());
  } finally {
    lock.releaseLock();
  }
}

/**
 * The workbook is private by default and is created in the account running
 * this script. A stored ID is never replaced automatically if access fails.
 */
function getResponseManager_(props) {
  const key='response_manager_spreadsheet_id';
  const id=props.getProperty(key);
  if(id) return SpreadsheetApp.openById(id);
  const spreadsheet=SpreadsheetApp.create('Pratibha Foundation — Response Manager');
  props.setProperty(key,spreadsheet.getId());
  spreadsheet.setSpreadsheetTimeZone('Asia/Kolkata');
  const info=spreadsheet.getSheets()[0];
  info.setName('Read Me');
  info.getRange('A1:B5').setValues([
    ['Pratibha Foundation','Private response manager'],
    ['Volunteer Applications','Volunteer applications'],
    ['Internship Applications','Internship applications'],
    ['Contact Enquiries','General contact enquiries'],
    ['Future events','Link each event form to this same workbook; use its own response tab.']
  ]);
  info.getRange('A1:B1').setFontWeight('bold');
  info.setColumnWidth(1,230);
  info.setColumnWidth(2,490);
  info.setFrozenRows(1);
  return spreadsheet;
}

/**
 * Locate the actual Google-created response tab by its associated form URL.
 * Do not assume the last tab belongs to this form. Never overwrite a tab or
 * unlink an existing destination. The native connection delivers new rows.
 */
function connectResponseTab_(form,spreadsheet,tabName) {
  const destination=form.getDestinationId();
  if(destination && destination!==spreadsheet.getId()) {
    throw new Error('Form '+form.getTitle()+' already has a different response destination. Review it manually; no existing responses were moved.');
  }
  if(!destination) {
    form.setDestination(FormApp.DestinationType.SPREADSHEET,spreadsheet.getId());
  }
  let tab=null;
  for(let attempt=0;attempt<15&&!tab;attempt++) {
    SpreadsheetApp.flush();
    const sheets=SpreadsheetApp.openById(spreadsheet.getId()).getSheets();
    for(const sheet of sheets) {
      const associated=sheet.getFormUrl();
      if(!associated) continue;
      if(associated===form.getEditUrl() || associated===form.getPublishedUrl()) {
        tab=sheet; break;
      }
      try {
        if(FormApp.openByUrl(associated).getId()===form.getId()) {
          tab=sheet; break;
        }
      } catch(error) {
        // An unrelated form may have restricted access. Never guess its tab.
      }
    }
    if(!tab) Utilities.sleep(1000);
  }
  if(!tab) throw new Error('Response destination linked for '+form.getTitle()+' but its native tab was not yet identified. Rerun this same project to finish; do not create a second workbook.');
  const sameName=spreadsheet.getSheetByName(tabName);
  if(sameName&&sameName.getSheetId()!==tab.getSheetId()) {
    throw new Error('Tab name '+tabName+' already belongs to a different sheet. Review the workbook; no data was overwritten.');
  }
  if(tab.getName()!==tabName) tab.setName(tabName);
  tab.setFrozenRows(1);
  return {tab:tab.getName(),url:spreadsheet.getUrl()+'#gid='+tab.getSheetId()};
}

function createDraftForms_(specs,props,master) {
    const results=master?{response_manager:master.getUrl()}:{};
    for(const spec of specs) {
      const stored=props.getProperty(spec.key);
      if(stored) {
        const record=JSON.parse(stored);
        if(!record.ready) throw new Error('Incomplete draft for '+spec.key+
          '. Inspect its editor in Drive before clearing this script property: '+record.id);
        const existing=FormApp.openById(record.id);
        const tab=master&&spec.tab?connectResponseTab_(existing,master,spec.tab):null;
        results[spec.key]={editor:existing.getEditUrl(),responder:existing.getPublishedUrl(),...(tab?{response_tab:tab}:{})};
        continue;
      }
      const form=FormApp.create(spec.title,false);
      props.setProperty(spec.key,JSON.stringify({id:form.getId(),ready:false}));
      form.setDescription('Use this form to request information or apply to take part in the foundation’s activities. Provide only details needed to handle your request. Do not include Aadhaar, PAN, bank details, identity documents or medical records. For questions about your information, email foundation.pratibha@gmail.com.');
      form.setCollectEmail(false);
      form.setLimitOneResponsePerUser(false);
      form.setAllowResponseEdits(false);
      form.setPublishingSummary(false);
      form.setShowLinkToRespondAgain(false);
      form.setConfirmationMessage('Thank you. Your response has been received. The foundation can use the contact details you provided to follow up.');
      for(const [kind,title,required] of spec.questions) {
        let item;
        if(kind==='paragraph') item=form.addParagraphTextItem();
        else if(kind==='days') item=form.addCheckboxItem().setChoiceValues(['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']);
        else if(kind==='date') item=form.addDateItem().setIncludesYear(true);
        else {
          item=form.addTextItem();
          if(kind==='email') item.setValidation(FormApp.createTextValidation().requireTextIsEmail().setHelpText('Enter a valid email address.').build());
          if(kind==='phone') item.setValidation(FormApp.createTextValidation().requireTextMatchesPattern('^[+0-9 ()-]{7,20}$').setHelpText('Enter a phone number including the country code if needed.').build());
        }
        item.setTitle(title).setRequired(required);
      }
      props.setProperty(spec.key,JSON.stringify({id:form.getId(),ready:true}));
      const tab=master&&spec.tab?connectResponseTab_(form,master,spec.tab):null;
      results[spec.key]={editor:form.getEditUrl(),responder:form.getPublishedUrl(),...(tab?{response_tab:tab}:{})};
    }
    // Only setup URLs are logged. Never log applicant data.
    console.log(JSON.stringify(results,null,2));
    return results;
}
