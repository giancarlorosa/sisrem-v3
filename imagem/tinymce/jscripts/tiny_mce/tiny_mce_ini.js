tinyMCE.init({
	// General options
	mode : "specific_textareas",
	editor_selector : "mceEditor",
	theme : "advanced",
	skin : "o2k7",
	skin_variant : "blue",
	plugins : "safari,inlinepopups,searchreplace,contextmenu,paste,directionality,noneditable,visualchars,template",
	//plugins : "safari,advhr,inlinepopups,searchreplace,contextmenu,paste,directionality,noneditable,visualchars,template",

	// Theme options
	theme_advanced_buttons1 : "bold,italic,underline,strikethrough,|,sub,sup,|,forecolor,backcolor,|,bullist,numlist,charmap,|,link,unlink,|,search,replace,|,undo,redo",
	theme_advanced_buttons2 : "",
	theme_advanced_buttons3 : "",
	theme_advanced_buttons4 : "",
	theme_advanced_toolbar_location : "top",
	theme_advanced_toolbar_align : "center",
	theme_advanced_statusbar_location : "bottom",
	theme_advanced_resizing : false,

	// Example content CSS (should be your site CSS)
	content_css : "css/content.css",
	
	// Atributos extras de limpeza do código fonte, principalmente ao colar
	language : "pt",
	//force_br_newlines : true,
	forced_root_block : '',
	paste_strip_class_attributes : "all",
	fix_nesting : true,
	cleanup_on_startup : true,
	apply_source_formatting : true,
	paste_auto_cleanup_on_paste : true,
	verify_html : true,
	nonbreaking_force_tab : true,
	apply_source_formatting : true,
	
	// Elementos válidos
	valid_elements : "a[href|target|title],strong/b,em/i,strike,u,#p[align],-ol[type|compact],-ul[type|compact],-li,br,-sub,-sup,-span",

	//#p[align],
	
	// Drop lists for link/image/media/template dialogs
	template_external_list_url : "lists/template_list.js",
	external_link_list_url : "lists/link_list.js",
	external_image_list_url : "lists/image_list.js",
	media_external_list_url : "lists/media_list.js",

	// Replace values for the template plugin
	template_replace_values : {
		username : "Some User",
		staffid : "991234"
	}
});