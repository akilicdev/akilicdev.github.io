'use strict';
{const m=/^#oda-([A-Z0-9]{5})$/i.exec(location.hash);if(m){katilKod=m[1].toUpperCase();history.replaceState(null,'',location.pathname);ac('online')}else ac('menu')}
