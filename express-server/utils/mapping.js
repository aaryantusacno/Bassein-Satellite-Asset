// Map React schemaKeys to PostgreSQL table names, upload folder, and file column name
const SCHEMA_MAPPING = {
    'Upload Images of ED': { table: 'executive_directors', folder: 'executive_directors', file_fields: ['photo', 'photograph'] },
    'UPLOAD SENIOR OFFICIALS IMAGES': { table: 'senior_officials', folder: 'senior_officials', file_fields: ['photo', 'photograph'] },
    'Upload Sliding Images': { table: 'homepage_sliders', folder: 'gallery', file_fields: ['image', 'banner_image'] },
    'Upload Gallery Images': { table: 'gallery_images', folder: 'gallery', file_fields: ['images', 'image_path'] },
    'Upload Organogram B&S Asset': { table: 'organograms', folder: 'organograms', file_fields: ['file', 'file_path'], defaults: { organogram_type: 'B&S Asset', version_title: 'Latest', effective_date: new Date().toISOString().split('T')[0], description: 'Organogram' } },
    'Upload Organogram SST': { table: 'organograms', folder: 'organograms', file_fields: ['file', 'file_path'], defaults: { organogram_type: 'SST' } },
    'Upload Organogram ST': { table: 'organograms', folder: 'organograms', file_fields: ['file', 'file_path'], defaults: { organogram_type: 'ST' } },
    'Upload Monthly Production Plan': { table: 'monthly_production_plan', folder: 'monthly_production', file_fields: ['file', 'document_file'] },
    'Upload Message from ED-Asset Manager': { table: 'ed_messages', folder: 'ed_messages', file_fields: ['file', 'file_path'] },
    'Upload Reports and Manuals': { table: 'reports_manuals', folder: 'reports', file_fields: ['file', 'file_upload'] },
    'Upload Internal Orders': { table: 'internal_orders', folder: 'reports', file_fields: ['file', 'file_upload'] },
    'Upload Annual Reports': { table: 'annual_reports', folder: 'annual_reports', file_fields: ['file', 'pdf_upload'] },
    'Upload Monthly Reports': { table: 'monthly_reports', folder: 'monthly_reports', file_fields: ['file', 'pdf_upload'] },
    'Upload DO Letters': { table: 'do_letters', folder: 'do_letters', file_fields: ['file', 'file_upload'] },
    'Upload Telephone Directory': { table: 'telephone_directory', folder: 'telephone_directory', file_fields: ['file', 'file_path'] },
    'Upload BPA Highlights': { table: 'bpa_highlights', folder: 'bpa', file_fields: ['file', 'file_path'] },
    'Upload BPA Reports': { table: 'bpa_reports', folder: 'bpa', file_fields: ['file', 'file_upload'] },
    'Upload BPA Trainings': { table: 'bpa_trainings', folder: 'bpa', file_fields: ['file', 'training_material_file'], optional_file: ['photos', 'photos_path'] },
    'Upload BPA Misc': { table: 'bpa_misc', folder: 'bpa', file_fields: ['file', 'file_upload'] },
    'Upload Technical Sessions': { table: 'technical_sessions', folder: 'technical_sessions', file_fields: ['file', 'presentation_file'] }
};

const FIELD_TO_COL = {
    displayOrder: 'display_order',
    startDate: 'start_date',
    endDate: 'end_date',
    issueDate: 'issue_date',
    orderNo: 'order_number',
    financialYear: 'financial_year',
    letterNo: 'letter_number',
    issuedBy: 'issued_by',
    officePhone: 'office_phone',
    mobile: 'mobile_number',
    contact: 'contact_information'
};

function mapColumnName(field, tableName) {
    if (field === 'date') {
        if (tableName === 'gallery_images') return 'event_date';
        if (tableName === 'organograms') return 'effective_date';
        if (tableName === 'internal_orders') return 'order_date';
        if (tableName === 'technical_sessions') return 'session_date';
        if (tableName === 'bpa_highlights') return 'highlight_date';
        if (tableName === 'bpa_trainings') return 'training_date';
        if (tableName === 'wells') return 'commissioning_date';
        return 'date';
    }
    
    if (FIELD_TO_COL[field]) {
        return FIELD_TO_COL[field];
    }
    
    if (field === 'link') {
        if (tableName === 'homepage_sliders') return 'redirect_link';
    }
    
    if (field === 'album') return 'album_name';
    if (field === 'event') return 'event_name';
    if (field === 'version') return tableName === 'organograms' ? 'version_title' : 'version_number';
    
    if (field === 'title') {
        if (tableName === 'homepage_sliders') return 'banner_title';
        if (tableName === 'monthly_reports') return 'report_title';
        if (tableName === 'technical_sessions') return 'session_title';
        if (tableName === 'annual_reports') return 'report_title';
        if (tableName === 'reports_manuals') return 'document_title';
        if (tableName === 'internal_orders') return 'order_title';
    }
    if (field === 'speaker') return 'speaker_name';
    
    return field.toLowerCase();
}

module.exports = {
    SCHEMA_MAPPING,
    mapColumnName
};
