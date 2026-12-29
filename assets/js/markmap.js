{{ with .Site.Params.markmap }}
{{ if .enable }}

(function() {
    if (document.querySelector('.markmap')) {
        window.markmap.autoLoader.renderAll();
    }
})();
{{ end }}
{{ end }}
