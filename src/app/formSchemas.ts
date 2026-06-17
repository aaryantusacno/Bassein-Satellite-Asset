export type FormField = {
  name: string;
  label: string;
  type: 'text' | 'textarea' | 'file' | 'files' | 'number' | 'date' | 'select' | 'email' | 'tel';
  options?: string[]; // for select
  required?: boolean;
};

export type FormSchema = {
  title: string;
  fields: FormField[];
};

export const FORM_SCHEMAS: Record<string, FormSchema> = {
  'Delete': {
    title: 'Delete Item',
    fields: [
      { name: 'item', label: 'Select Item to Delete', type: 'select', options: ['Report', 'Image', 'Document', 'User'], required: true },
      { name: 'confirmation', label: 'Confirmation Message', type: 'text', required: true },
      { name: 'reason', label: 'Reason for Deletion (optional)', type: 'textarea', required: false }
    ]
  },
  'Upload Images of ED': {
    title: 'Upload ED Image',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text', required: true },
      { name: 'photo', label: 'Photograph', type: 'file', required: true },
      { name: 'bio', label: 'Short Profile/Bio', type: 'textarea', required: true },
      { name: 'displayOrder', label: 'Display Order', type: 'number', required: true }
    ]
  },
  'UPLOAD SENIOR OFFICIALS IMAGES': {
    title: 'Upload Senior Official',
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text', required: true },
      { name: 'department', label: 'Department', type: 'text', required: true },
      { name: 'photo', label: 'Photograph', type: 'file', required: true },
      { name: 'contact', label: 'Contact Information (optional)', type: 'text', required: false },
      { name: 'displayOrder', label: 'Display Order', type: 'number', required: true }
    ]
  },
  'Upload Sliding Images': {
    title: 'Upload Sliding Image',
    fields: [
      { name: 'title', label: 'Banner Title', type: 'text', required: true },
      { name: 'image', label: 'Banner Image', type: 'file', required: true },
      { name: 'caption', label: 'Caption/Text', type: 'text', required: true },
      { name: 'link', label: 'Redirect Link (optional)', type: 'text', required: false },
      { name: 'startDate', label: 'Start Date', type: 'date', required: true },
      { name: 'endDate', label: 'End Date', type: 'date', required: true },
      { name: 'displayOrder', label: 'Display Order', type: 'number', required: true }
    ]
  },
  'Upload Gallery Images': {
    title: 'Upload Gallery Images',
    fields: [
      { name: 'album', label: 'Album Name', type: 'text', required: true },
      { name: 'event', label: 'Event Name', type: 'text', required: true },
      { name: 'images', label: 'Image(s)', type: 'files', required: true },
      { name: 'date', label: 'Event Date', type: 'date', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'tags', label: 'Tags/Category', type: 'text', required: true }
    ]
  },
  'Upload Organogram B&S Asset': {
    title: 'Organogram B&S Asset',
    fields: [
      { name: 'file', label: 'Organogram File (PDF/Image)', type: 'file', required: true }
    ]
  },
  'Upload Organogram SST': {
    title: 'Organogram SST',
    fields: [
      { name: 'version', label: 'Version/Title', type: 'text', required: true },
      { name: 'file', label: 'Organogram File', type: 'file', required: true },
      { name: 'date', label: 'Effective Date', type: 'date', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true }
    ]
  },
  'Upload Organogram ST': {
    title: 'Organogram ST',
    fields: [
      { name: 'version', label: 'Version/Title', type: 'text', required: true },
      { name: 'file', label: 'Organogram File', type: 'file', required: true },
      { name: 'date', label: 'Effective Date', type: 'date', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true }
    ]
  },
  'Upload Monthly Production Plan': {
    title: 'Monthly Production Plan',
    fields: [
      { name: 'month', label: 'Month', type: 'select', options: ['January','February','March','April','May','June','July','August','September','October','November','December'], required: true },
      { name: 'year', label: 'Year', type: 'number', required: true },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'file', label: 'Document File', type: 'file', required: true },
      { name: 'remarks', label: 'Remarks/Summary', type: 'textarea', required: true }
    ]
  },
  'Upload Message from ED-Asset Manager': {
    title: 'Message from ED-Asset Manager',
    fields: [
      { name: 'file', label: 'Message Text File (.txt)', type: 'file', required: true }
    ]
  },
  'Upload Reports and Manuals': {
    title: 'Reports and Manuals',
    fields: [
      { name: 'title', label: 'Document Title', type: 'text', required: true },
      { name: 'category', label: 'Category (Report/Manual)', type: 'select', options: ['Report', 'Manual'], required: true },
      { name: 'version', label: 'Version Number', type: 'text', required: true },
      { name: 'file', label: 'File Upload', type: 'file', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'issueDate', label: 'Issue Date', type: 'date', required: true }
    ]
  },
  'Upload Internal Orders': {
    title: 'Internal Orders',
    fields: [
      { name: 'orderNo', label: 'Order Number', type: 'text', required: true },
      { name: 'title', label: 'Order Title', type: 'text', required: true },
      { name: 'date', label: 'Order Date', type: 'date', required: true },
      { name: 'file', label: 'File Upload', type: 'file', required: true },
      { name: 'department', label: 'Department', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true }
    ]
  },
  'Upload Annual Reports': {
    title: 'Annual Reports',
    fields: [
      { name: 'financialYear', label: 'Financial Year', type: 'text', required: true },
      { name: 'title', label: 'Report Title', type: 'text', required: true },
      { name: 'file', label: 'PDF Upload', type: 'file', required: true },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true },
      { name: 'date', label: 'Publication Date', type: 'date', required: true }
    ]
  },
  'Upload Monthly Reports': {
    title: 'Monthly Reports',
    fields: [
      { name: 'month', label: 'Month', type: 'select', options: ['January','February','March','April','May','June','July','August','September','October','November','December'], required: true },
      { name: 'year', label: 'Year', type: 'number', required: true },
      { name: 'title', label: 'Report Title', type: 'text', required: true },
      { name: 'file', label: 'PDF Upload', type: 'file', required: true },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true }
    ]
  },
  'Upload DO Letters': {
    title: 'DO Letters',
    fields: [
      { name: 'letterNo', label: 'Letter Number', type: 'text', required: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'issuedBy', label: 'Issued By', type: 'text', required: true },
      { name: 'file', label: 'File Upload', type: 'file', required: true },
      { name: 'remarks', label: 'Remarks', type: 'textarea', required: true }
    ]
  },
  'Upload Telephone Directory': {
    title: 'Telephone Directory',
    fields: [
      { name: 'employeeName', label: 'Employee Name', type: 'text', required: false },
      { name: 'designation', label: 'Designation', type: 'text', required: false },
      { name: 'department', label: 'Department', type: 'text', required: false },
      { name: 'officePhone', label: 'Office Phone', type: 'tel', required: false },
      { name: 'mobile', label: 'Mobile Number', type: 'tel', required: false },
      { name: 'email', label: 'Email', type: 'email', required: false },
      { name: 'file', label: 'OR Upload Excel/PDF Directory', type: 'file', required: false }
    ]
  },
  'Upload BPA Highlights': {
    title: 'BPA Highlights',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'date', label: 'Highlight Date', type: 'date', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'file', label: 'Supporting File/Image', type: 'file', required: true },
      { name: 'displayOrder', label: 'Display Order', type: 'number', required: true }
    ]
  },
  'Upload BPA Reports': {
    title: 'BPA Reports',
    fields: [
      { name: 'title', label: 'Report Title', type: 'text', required: true },
      { name: 'period', label: 'Report Period', type: 'text', required: true },
      { name: 'file', label: 'File Upload', type: 'file', required: true },
      { name: 'summary', label: 'Summary', type: 'textarea', required: true },
      { name: 'date', label: 'Publication Date', type: 'date', required: true }
    ]
  },
  'Upload BPA Trainings': {
    title: 'BPA Trainings',
    fields: [
      { name: 'title', label: 'Training Title', type: 'text', required: true },
      { name: 'date', label: 'Training Date', type: 'date', required: true },
      { name: 'venue', label: 'Venue', type: 'text', required: true },
      { name: 'trainer', label: 'Trainer/Faculty', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'file', label: 'Training Material File', type: 'file', required: true },
      { name: 'photos', label: 'Photos (optional)', type: 'file', required: false }
    ]
  },
  'Upload BPA Misc': {
    title: 'BPA Misc',
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'category', label: 'Category', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'file', label: 'File Upload', type: 'file', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true }
    ]
  },
  'Upload Technical Sessions': {
    title: 'Technical Sessions',
    fields: [
      { name: 'title', label: 'Session Title', type: 'text', required: true },
      { name: 'date', label: 'Session Date', type: 'date', required: true },
      { name: 'speaker', label: 'Speaker Name', type: 'text', required: true },
      { name: 'department', label: 'Department/Organization', type: 'text', required: true },
      { name: 'description', label: 'Session Description', type: 'textarea', required: true },
      { name: 'file', label: 'Presentation File (PPT/PDF)', type: 'file', required: true }
    ]
  }
};
