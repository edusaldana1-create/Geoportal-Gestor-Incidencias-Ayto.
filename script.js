// script.js
const SUPABASE_URL = 'https://ftenslelywsdimptcotm.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0ZW5zbGVseXdzZGltcHRjb3RtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4MTA4NjksImV4cCI6MjA5ODM4Njg2OX0.Xw_wa52o_xtK8r-_4Y5q6ZCZuTZMD173qvmWT7bSMzw';

const CATEGORIAS_EJEMPLO = [
    { id: 1, nombre: 'Baches y Asfalto', icono: '🕳️' },
    { id: 2, nombre: 'Alumbrado Público', icono: '💡' },
    { id: 3, nombre: 'Aceras y Vía Peatonal', icono: '🚶' },
    { id: 4, nombre: 'Señalización y Tráfico', icono: '🛑' },
    { id: 5, nombre: 'Parques y Jardines', icono: '🌳' },
    { id: 6, nombre: 'Residuos y Limpieza', icono: '🗑️' },
    { id: 7, nombre: 'Graffitis y Fachadas', icono: '🎨' },
    { id: 8, nombre: 'Seguridad Vía Pública', icono: '🚔' },
    { id: 9, nombre: 'Agua y Saneamiento', icono: '💧' },
    { id: 10, nombre: 'Ruido y Contaminación', icono: '🔊' },
    { id: 11, nombre: 'Otros', icono: '📌' }
];

const SUBCATEGORIAS_EJEMPLO = [
    { id: 1, categoria_id: 1, nombre: 'Socavón / Bache en la calzada' },
    { id: 2, categoria_id: 1, nombre: 'Hundimiento del firme' },
    { id: 3, categoria_id: 1, nombre: 'Grietas peligrosas en el asfalto' },
    { id: 4, categoria_id: 1, nombre: 'Tapa de registro hundida o levantada' },
    { id: 5, categoria_id: 1, nombre: 'Petición de reasfaltado' },
    { id: 6, categoria_id: 2, nombre: 'Farola apagada / Fundida' },
    { id: 7, categoria_id: 2, nombre: 'Farolas con parpadeo constante' },
    { id: 8, categoria_id: 2, nombre: 'Tramo a oscuras (Fallo de circuito)' },
    { id: 9, categoria_id: 2, nombre: 'Soporte o farola rota / Dañada' },
    { id: 10, categoria_id: 2, nombre: 'Luminaria descolgada o peligro de caída' },
    { id: 11, categoria_id: 3, nombre: 'Baldosas sueltas, rotas o ausentes' },
    { id: 12, categoria_id: 3, nombre: 'Bordillo dañado o levantado' },
    { id: 13, categoria_id: 3, nombre: 'Hundimiento en zona peatonal' },
    { id: 14, categoria_id: 3, nombre: 'Rampa de accesibilidad dañada' },
    { id: 15, categoria_id: 3, nombre: 'Desperfecto en calle peatonal / Plaza' },
    { id: 16, categoria_id: 4, nombre: 'Señal vertical caída, girada o rota' },
    { id: 17, categoria_id: 4, nombre: 'Señal tapada por árboles o vegetación' },
    { id: 18, categoria_id: 4, nombre: 'Pintura vial borrada (Pasos de peatones)' },
    { id: 19, categoria_id: 4, nombre: 'Semáforo averiado / Apagado' },
    { id: 20, categoria_id: 4, nombre: 'Falta o rotura de espejo de visibilidad' },
    { id: 21, categoria_id: 5, nombre: 'Zonas infantiles (Columpios o suelo rotos)' },
    { id: 22, categoria_id: 5, nombre: 'Mobiliario de parque (Bancos o mesas rotas)' },
    { id: 23, categoria_id: 5, nombre: 'Poda / Rama con riesgo de caída' },
    { id: 24, categoria_id: 5, nombre: 'Fuga en el sistema de riego automático' },
    { id: 25, categoria_id: 5, nombre: 'Fuentes públicas (Sin agua o pérdidas)' },
    { id: 26, categoria_id: 6, nombre: 'Contenedor roto, quemado o sin tapa' },
    { id: 27, categoria_id: 6, nombre: 'Acumulación de residuos / Muebles fuera' },
    { id: 28, categoria_id: 6, nombre: 'Papelera rota, arrancada o llena' },
    { id: 29, categoria_id: 6, nombre: 'Falta de limpieza en calle/plaza' },
    { id: 30, categoria_id: 6, nombre: 'Petición de desbroce de solares o cunetas' },
    { id: 31, categoria_id: 7, nombre: 'Pintadas en mobiliario urbano o monumentos' },
    { id: 32, categoria_id: 7, nombre: 'Pintadas en edificios públicos' },
    { id: 33, categoria_id: 7, nombre: 'Retirada de carteles o pegatinas masivas' },
    { id: 34, categoria_id: 7, nombre: 'Desprendimiento en fachadas públicas' },
    { id: 35, categoria_id: 8, nombre: 'Vehículo aparentemente abandonado' },
    { id: 36, categoria_id: 8, nombre: 'Vallas de protección caídas o ausentes' },
    { id: 37, categoria_id: 8, nombre: 'Zanja u obra mal señalizada/protegida' },
    { id: 38, categoria_id: 8, nombre: 'Ocupación indebida de la vía pública' },
    { id: 39, categoria_id: 9, nombre: 'Fuga de agua potable (Reventón de tubería)' },
    { id: 40, categoria_id: 9, nombre: 'Imbornal / Alcantarilla atascada' },
    { id: 41, categoria_id: 9, nombre: 'Tapa de alcantarilla suelta (Ruidos)' },
    { id: 42, categoria_id: 9, nombre: 'Mal olor procedente del alcantarillado' },
    { id: 43, categoria_id: 10, nombre: 'Ruido de terrazas / Locales fuera de horario' },
    { id: 44, categoria_id: 10, nombre: 'Ruido por obras sin licencia' },
    { id: 45, categoria_id: 10, nombre: 'Uso indebido de megafonía o alarmas' },
    { id: 46, categoria_id: 11, nombre: 'Plagas (Roedores, cucarachas, procesionaria)' },
    { id: 47, categoria_id: 11, nombre: 'Retirada de animales muertos en la vía' },
    { id: 48, categoria_id: 11, nombre: 'Cables eléctricos o de telefonía sueltos' },
    { id: 49, categoria_id: 11, nombre: 'Incidencias no clasificadas' }
];

const TECNICOS_EJEMPLO = [
    { id: 1, nombre: 'Diego Olcina', email: 'diego.olcina@ayuntamiento.es', telefono: '600111222' },
    { id: 2, nombre: 'Jaime Saldaña', email: 'jaime.saldana@ayuntamiento.es', telefono: '600222333' },
    { id: 3, nombre: 'Héctor Ruiz', email: 'hector.ruiz@ayuntamiento.es', telefono: '600333444' },
    { id: 4, nombre: 'Aitana Sahagún', email: 'aitana.sahagun@ayuntamiento.es', telefono: '600444555' }
];

let map = null;
let marcadores = [];
let incidenciasData = [];
let filtroEstadoActual = 'todas';
let marcadorNuevoPunto = null;
let coordenadasSeleccionadas = null;
let modoSeleccionPunto = false;
let clickHandlerForm = null;
let categoriasData = [];
let subcategoriasData = [];
let tecnicosData = [];
let datosTecnicosMap = {};
let capaGeojson = null;
let capaOSM = null;
let capaSatelite = null;
let capaSimple = null;
let capaActual = 'osm';
let popupIncidenciaId = null;
let fotoSeleccionada = null;
let layerSelectorVisible = false;
let popupPrioridadActual = 'Media';
let popupTimeout = null;
let anilloPulso = null;
let moveEndHandler = null;

const estadoDisplay = {
    'Sin asignar': 'Sin asignar',
    'Pendiente': 'Pendiente',
    'En proceso': 'En proceso',
    'Resuelto': 'Resuelto',
    'Finalizado': 'Finalizado'
};

const estadoBadgeClass = {
    'Sin asignar': 'badge-Sin_asignar',
    'Pendiente': 'badge-Pendiente',
    'En proceso': 'badge-En_proceso',
    'Resuelto': 'badge-Resuelto',
    'Finalizado': 'badge-Finalizado'
};

const prioridadBadgeClass = {
    'Baja': 'badge-Baja',
    'Media': 'badge-Media',
    'Alta': 'badge-Alta',
    'Urgente': 'badge-Urgente'
};

const estadoColor = {
    'Sin asignar': '#94a3b8',
    'Pendiente': '#f59e0b',
    'En proceso': '#3b82f6',
    'Resuelto': '#22c55e',
    'Finalizado': '#6b7280'
};

const categoriaIconos = {};
CATEGORIAS_EJEMPLO.forEach(c => { categoriaIconos[c.nombre] = c.icono || '📌'; });

function abrirImagenAmpliada(url) {
    if (!url || !url.startsWith('http')) return;
    const modal = document.getElementById('modalImagen');
    const img = document.getElementById('imagenAmpliada');
    img.src = url;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function cerrarModalImagen(event) {
    if (event && event.target !== event.currentTarget && !event.target.classList.contains('btn-cerrar-imagen')) {
        return;
    }
    const modal = document.getElementById('modalImagen');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    const img = document.getElementById('imagenAmpliada');
    img.src = '';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (document.getElementById('modalImagen').classList.contains('active')) {
            cerrarModalImagen(e);
        }
    }
});

function previsualizarFoto(input) {
    const file = input.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
        alert('❌ La imagen no puede superar los 5MB');
        input.value = '';
        return;
    }
    
    fotoSeleccionada = file;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const preview = document.getElementById('fotoPreview');
        preview.src = e.target.result;
        document.getElementById('previewContainer').classList.add('visible');
        document.getElementById('fotoLabelPrincipal').classList.add('oculto');
        document.getElementById('fotoLabelSecundario').classList.add('oculto');
        const nombreArchivo = document.getElementById('nombreArchivo');
        nombreArchivo.textContent = `📎 ${file.name}`;
        nombreArchivo.classList.add('visible');
    };
    reader.readAsDataURL(file);
}

function removerFoto() {
    fotoSeleccionada = null;
    document.getElementById('inputFoto').value = '';
    document.getElementById('fotoPreview').src = '';
    document.getElementById('previewContainer').classList.remove('visible');
    document.getElementById('fotoLabelPrincipal').classList.remove('oculto');
    document.getElementById('fotoLabelSecundario').classList.remove('oculto');
    document.getElementById('nombreArchivo').classList.remove('visible');
    document.getElementById('nombreArchivo').textContent = '';
}

async function subirFotoAlStorage(file, incidenciaId) {
    if (!file) return null;
    
    const extension = file.name.split('.').pop();
    const fileName = `${incidenciaId}-${Date.now()}.${extension}`;
    
    try {
        const response = await fetch(`${SUPABASE_URL}/storage/v1/object/incidencias/${fileName}`, {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`
            },
            body: file
        });
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Error subiendo foto: ${response.status} - ${errorText}`);
        }
        
        const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/incidencias/${fileName}`;
        console.log('✅ Foto subida correctamente:', publicUrl);
        return publicUrl;
        
    } catch (error) {
        console.error('❌ Error al subir foto:', error);
        return null;
    }
}

function initMap() {
    if (!map) {
        map = L.map('map', { center: [38.3964, -0.5254], zoom: 15, zoomControl: false });
        
        capaOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        });
        
        capaSatelite = L.tileLayer('https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
            subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
            maxZoom: 20,
            attribution: '© Google'
        });
        
        capaSimple = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
            attribution: '© OpenStreetMap, © CartoDB',
            maxZoom: 19
        });
        
        capaOSM.addTo(map);
        setTimeout(() => map.invalidateSize(), 100);

        document.getElementById('zoomInBtn').addEventListener('click', function() {
            map.zoomIn();
        });
        document.getElementById('zoomOutBtn').addEventListener('click', function() {
            map.zoomOut();
        });
    }
    return map;
}

function toggleLayerSelector() {
    layerSelectorVisible = !layerSelectorVisible;
    const dropdown = document.getElementById('layerSelector');
    dropdown.classList.toggle('visible', layerSelectorVisible);
}

function cambiarCapa(capa) {
    document.getElementById('layerSelector').classList.remove('visible');
    layerSelectorVisible = false;
    
    if (capaOSM) map.removeLayer(capaOSM);
    if (capaSatelite) map.removeLayer(capaSatelite);
    if (capaSimple) map.removeLayer(capaSimple);
    
    if (capa === 'osm') {
        if (!capaOSM) {
            capaOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 19
            });
        }
        capaOSM.addTo(map);
        capaActual = 'osm';
    } else if (capa === 'satelite') {
        if (!capaSatelite) {
            capaSatelite = L.tileLayer('https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
                subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
                maxZoom: 20,
                attribution: '© Google'
            });
        }
        capaSatelite.addTo(map);
        capaActual = 'satelite';
    } else if (capa === 'simple') {
        if (!capaSimple) {
            capaSimple = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                attribution: '© OpenStreetMap, © CartoDB',
                maxZoom: 19
            });
        }
        capaSimple.addTo(map);
        capaActual = 'simple';
    }
    
    document.querySelectorAll('.layer-option .check').forEach(el => el.classList.remove('visible'));
    document.getElementById(`check-${capa}`).classList.add('visible');
}

function togglePanel() {
    const panel = document.getElementById('panelIzquierdo');
    const btn = document.getElementById('btnTogglePanel');
    const showBtn = document.getElementById('btnShowPanel');
    panel.classList.toggle('collapsed');
    const isCollapsed = panel.classList.contains('collapsed');
    btn.textContent = isCollapsed ? '▶' : '◀';
    showBtn.classList.toggle('visible', isCollapsed);
    setTimeout(() => { if (map) map.invalidateSize(); }, 350);
}

function cargarGeoJSON() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.geojson,.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(ev) {
            try {
                const data = JSON.parse(ev.target.result);
                if (capaGeojson) { map.removeLayer(capaGeojson); capaGeojson = null; }
                capaGeojson = L.geoJSON(data, {
                    style: { color: '#8b5cf6', weight: 3, fillOpacity: 0.2 },
                    onEachFeature: function(feature, layer) {
                        if (feature.properties) {
                            let popupText = '<b>GeoJSON</b><br>';
                            for (let key in feature.properties) {
                                popupText += `<b>${key}:</b> ${feature.properties[key]}<br>`;
                            }
                            layer.bindPopup(popupText);
                        }
                    }
                }).addTo(map);
                map.fitBounds(capaGeojson.getBounds());
                alert('✅ GeoJSON cargado correctamente');
            } catch (err) { alert('❌ Error al cargar GeoJSON: ' + err.message); }
        };
        reader.readAsText(file);
    };
    input.click();
}

async function cargarCategorias() {
    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/categorias?activo=eq.true&order=orden.asc`, {
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }
        });
        if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
                categoriasData = data;
                data.forEach(c => { categoriaIconos[c.nombre] = c.icono || '📌'; });
                return true;
            }
        }
        categoriasData = CATEGORIAS_EJEMPLO;
        return false;
    } catch (error) {
        categoriasData = CATEGORIAS_EJEMPLO;
        return false;
    }
}

function cargarCategoriasEnSelects() {
    const filtroSelect = document.getElementById('filtroCategoria');
    filtroSelect.innerHTML = '<option value="">Categoría</option>';
    categoriasData.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.nombre;
        option.textContent = cat.icono ? `${cat.icono} ${cat.nombre}` : cat.nombre;
        filtroSelect.appendChild(option);
    });

    const formSelect = document.getElementById('nuevoCategoria');
    formSelect.innerHTML = '<option value="">Seleccionar</option>';
    categoriasData.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.nombre;
        option.textContent = cat.icono ? `${cat.icono} ${cat.nombre}` : cat.nombre;
        formSelect.appendChild(option);
    });
}

async function cargarSubcategorias() {
    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/subcategorias?activo=eq.true&order=orden.asc`, {
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }
        });
        if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
                subcategoriasData = data;
                return true;
            }
        }
        subcategoriasData = SUBCATEGORIAS_EJEMPLO;
        return false;
    } catch (error) {
        subcategoriasData = SUBCATEGORIAS_EJEMPLO;
        return false;
    }
}

function cargarSubcategoriasForm() {
    const categoriaNombre = document.getElementById('nuevoCategoria').value;
    const selectSub = document.getElementById('nuevoSubcategoria');
    if (!categoriaNombre) { selectSub.innerHTML = '<option value="">Seleccionar</option>'; return; }
    const categoria = categoriasData.find(c => c.nombre === categoriaNombre);
    if (!categoria) { selectSub.innerHTML = '<option value="">Seleccionar</option>'; return; }
    const subcategoriasFiltradas = subcategoriasData.filter(s => s.categoria_id === categoria.id);
    if (subcategoriasFiltradas.length === 0) { selectSub.innerHTML = '<option value="">Sin subcategorías</option>'; return; }
    selectSub.innerHTML = '<option value="">Seleccionar</option>';
    subcategoriasFiltradas.forEach(sub => {
        const option = document.createElement('option');
        option.value = sub.nombre;
        option.textContent = sub.nombre;
        selectSub.appendChild(option);
    });
}

async function cargarTecnicos() {
    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/tecnicos?activo=eq.true&order=nombre.asc`, {
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }
        });
        if (response.ok) {
            const data = await response.json();
            if (data && data.length > 0) {
                tecnicosData = data;
                return true;
            }
        }
        tecnicosData = TECNICOS_EJEMPLO;
        return false;
    } catch (error) {
        tecnicosData = TECNICOS_EJEMPLO;
        return false;
    }
}

function cargarTecnicosEnSelects() {
    datosTecnicosMap = {};
    tecnicosData.forEach(t => { datosTecnicosMap[t.email] = { nombre: t.nombre, telefono: t.telefono || '' }; });

    const filtroSelect = document.getElementById('filtroTecnico');
    filtroSelect.innerHTML = '<option value="">Técnico</option>';
    tecnicosData.forEach(t => {
        const option = document.createElement('option');
        option.value = t.nombre;
        option.textContent = t.nombre;
        filtroSelect.appendChild(option);
    });

    const formSelect = document.getElementById('nuevoTecnico');
    formSelect.innerHTML = '<option value="">Seleccionar</option>';
    tecnicosData.forEach(t => {
        const option = document.createElement('option');
        option.value = t.email;
        option.textContent = t.nombre;
        formSelect.appendChild(option);
    });
}

function actualizarDatosTecnicoForm() {
    const email = document.getElementById('nuevoTecnico').value;
    const datos = datosTecnicosMap[email] || {};
    document.getElementById('tecnicoEmailDisplay').innerHTML = `📧 <span>${email || '--'}</span>`;
    document.getElementById('tecnicoTelefonoDisplay').innerHTML = `📞 <span>${datos.telefono || '--'}</span>`;
}

function toggleFormulario() {
    const form = document.getElementById('formDerecha');
    const btn = document.getElementById('btnAbrirForm');
    if (form.classList.contains('visible')) {
        form.classList.remove('visible');
        btn.classList.remove('activo');
        btn.textContent = '✚';
        desactivarSeleccionPunto();
        if (marcadorNuevoPunto) { map.removeLayer(marcadorNuevoPunto); marcadorNuevoPunto = null; }
        coordenadasSeleccionadas = null;
        document.getElementById('mensajeForm').className = 'mensaje';
        document.getElementById('mensajeForm').style.display = 'none';
        document.getElementById('btnSeleccionarMapa').classList.remove('activo');
        document.getElementById('btnSeleccionarMapa').textContent = 'Seleccionar en el mapa';
        removerFoto();
    } else {
        form.classList.add('visible');
        btn.classList.add('activo');
        btn.textContent = '✕';
        document.getElementById('nuevoTitulo').value = '';
        document.getElementById('nuevoDescripcion').value = '';
        document.getElementById('nuevoObservaciones').value = '';
        document.getElementById('nuevoEstado').value = 'Pendiente';
        document.getElementById('nuevoPrioridad').value = 'Media';
        document.getElementById('nuevoCategoria').value = '';
        document.getElementById('nuevoSubcategoria').innerHTML = '<option value="">Seleccionar</option>';
        document.getElementById('nuevoTecnico').value = '';
        document.getElementById('tecnicoEmailDisplay').innerHTML = '📧 <span>--</span>';
        document.getElementById('tecnicoTelefonoDisplay').innerHTML = '📞 <span>--</span>';
        document.getElementById('mensajeForm').className = 'mensaje';
        document.getElementById('mensajeForm').style.display = 'none';
        document.getElementById('btnSeleccionarMapa').classList.remove('activo');
        document.getElementById('btnSeleccionarMapa').textContent = 'Seleccionar en el mapa';
        removerFoto();
        activarSeleccionPunto();
    }
}

function activarSeleccionPunto() {
    const btn = document.getElementById('btnSeleccionarMapa');
    if (modoSeleccionPunto) { desactivarSeleccionPunto(); btn.classList.remove('activo'); btn.textContent = 'Seleccionar en el mapa'; return; }
    modoSeleccionPunto = true;
    btn.classList.add('activo');
    btn.textContent = '⏹ Cancelar';
    map.getContainer().style.cursor = 'crosshair';
    if (clickHandlerForm) map.off('click', clickHandlerForm);
    clickHandlerForm = function(e) {
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;
        coordenadasSeleccionadas = { lat, lng };
        if (marcadorNuevoPunto) map.removeLayer(marcadorNuevoPunto);
        const marker = L.circleMarker([lat, lng], {
            radius: 8,
            fillColor: '#e8a87c',
            color: '#d4895a',
            weight: 2,
            fillOpacity: 0.9
        }).addTo(map);
        marcadorNuevoPunto = marker;
        mostrarMensajeForm('Ubicación seleccionada en el mapa', 'exito');
        desactivarSeleccionPunto();
        btn.classList.remove('activo');
        btn.textContent = 'Seleccionar en el mapa';
    };
    map.on('click', clickHandlerForm);
}

function desactivarSeleccionPunto() {
    modoSeleccionPunto = false;
    map.getContainer().style.cursor = '';
    if (clickHandlerForm) { map.off('click', clickHandlerForm); clickHandlerForm = null; }
}

function mostrarMensajeForm(texto, tipo = 'exito') {
    const mensaje = document.getElementById('mensajeForm');
    mensaje.className = 'mensaje ' + tipo;
    mensaje.textContent = texto;
    mensaje.style.display = 'block';
    setTimeout(() => { mensaje.style.display = 'none'; }, 5000);
}

async function crearNuevaIncidencia() {
    if (!coordenadasSeleccionadas) { mostrarMensajeForm('❌ Selecciona una ubicación en el mapa', 'error'); return; }
    const titulo = document.getElementById('nuevoTitulo').value.trim();
    if (!titulo) { mostrarMensajeForm('❌ El título es obligatorio', 'error'); document.getElementById('nuevoTitulo').classList.add('campo-invalido'); return; }
    document.getElementById('nuevoTitulo').classList.remove('campo-invalido');
    const categoria = document.getElementById('nuevoCategoria').value;
    if (!categoria) { mostrarMensajeForm('❌ La categoría es obligatoria', 'error'); document.getElementById('nuevoCategoria').classList.add('campo-invalido'); return; }
    document.getElementById('nuevoCategoria').classList.remove('campo-invalido');
    const subcategoria = document.getElementById('nuevoSubcategoria').value;
    if (!subcategoria) { mostrarMensajeForm('❌ La subcategoría es obligatoria', 'error'); document.getElementById('nuevoSubcategoria').classList.add('campo-invalido'); return; }
    document.getElementById('nuevoSubcategoria').classList.remove('campo-invalido');
    const email = document.getElementById('nuevoTecnico').value || null;

    const btn = document.getElementById('btnCrearIncidencia');
    btn.disabled = true;
    btn.textContent = '⏳ Creando...';

    try {
        const nuevaIncidencia = {
            titulo: titulo,
            categoria: categoria,
            subcategoria: subcategoria,
            estado: document.getElementById('nuevoEstado').value,
            prioridad: document.getElementById('nuevoPrioridad').value,
            descripcion: document.getElementById('nuevoDescripcion').value.trim() || null,
            email: email,
            telefono: email ? (datosTecnicosMap[email]?.telefono || null) : null,
            observaciones: document.getElementById('nuevoObservaciones').value.trim() || null,
            latitud: coordenadasSeleccionadas.lat,
            longitud: coordenadasSeleccionadas.lng,
            geom: `SRID=4326;POINT(${coordenadasSeleccionadas.lng} ${coordenadasSeleccionadas.lat})`,
            direccion: null,
            municipio: null,
            provincia: null,
            codigo_postal: null,
            barrio: null,
            nombre_local: null,
            usuario_asignado: email ? (datosTecnicosMap[email]?.nombre || null) : null,
            ubicacion_manual: true,
            ubicado_por: 'usuario_formulario',
            fecha_ubicacion: new Date().toISOString(),
            foto_url: null
        };

        const response = await fetch(`${SUPABASE_URL}/rest/v1/incidencias`, {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(nuevaIncidencia)
        });
        
        if (!response.ok) { 
            const errorText = await response.text(); 
            throw new Error(`Error ${response.status}: ${errorText}`); 
        }
        
        const data = await response.json();
        const incidenciaCreada = data[0];
        
        let fotoUrl = null;
        if (fotoSeleccionada && incidenciaCreada && incidenciaCreada.id) {
            try {
                fotoUrl = await subirFotoAlStorage(fotoSeleccionada, incidenciaCreada.id);
                if (fotoUrl) {
                    const updateResponse = await fetch(`${SUPABASE_URL}/rest/v1/incidencias?id=eq.${incidenciaCreada.id}`, {
                        method: 'PATCH',
                        headers: {
                            'apikey': SUPABASE_KEY,
                            'Authorization': `Bearer ${SUPABASE_KEY}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ foto_url: fotoUrl })
                    });
                    
                    if (!updateResponse.ok) {
                        console.error('Error al actualizar la foto:', await updateResponse.text());
                    } else {
                        console.log('✅ Foto actualizada correctamente en la incidencia');
                        incidenciaCreada.foto_url = fotoUrl;
                    }
                }
            } catch (error) {
                console.error('Error subiendo foto:', error);
            }
        }

        mostrarMensajeForm('✅ Incidencia creada correctamente', 'exito');
        removerFoto();
        await cargarIncidencias();
        toggleFormulario();
    } catch (error) {
        mostrarMensajeForm(`❌ Error: ${error.message}`, 'error');
        console.error('Error detallado:', error);
    } finally {
        btn.disabled = false;
        btn.textContent = 'Crear Incidencia';
    }
}

function actualizarContadores(data) {
    const total = data.length;
    const pendientes = data.filter(i => i.estado === 'Pendiente').length;
    const proceso = data.filter(i => i.estado === 'En proceso').length;
    const resueltos = data.filter(i => i.estado === 'Resuelto').length;
    const urgentes = data.filter(i => i.prioridad === 'Urgente').length;
    
    document.getElementById('countTodas').textContent = total;
    document.getElementById('countPendiente').textContent = pendientes;
    document.getElementById('countProceso').textContent = proceso;
    document.getElementById('countResuelto').textContent = resueltos;
    document.getElementById('countUrgente').textContent = urgentes;
    document.getElementById('btnShowPanelCount').textContent = total;
}

function filtrarPorEstado(estado) {
    filtroEstadoActual = estado;
    document.querySelectorAll('.btn-filtro').forEach(btn => btn.classList.remove('active'));
    const mapBtn = {
        'todas': 'btn-todas',
        'Pendiente': 'btn-pendiente',
        'En proceso': 'btn-proceso',
        'urgente': 'btn-urgente',
        'Resuelto': 'btn-resuelto'
    };
    document.querySelector(`.${mapBtn[estado] || 'btn-todas'}`).classList.add('active');
    aplicarFiltros();
}

function aplicarFiltros() {
    const categoria = document.getElementById('filtroCategoria').value;
    const prioridad = document.getElementById('filtroPrioridad').value;
    const tecnico = document.getElementById('filtroTecnico').value;

    let dataFiltrada = [...incidenciasData];
    
    if (filtroEstadoActual === 'todas') {
        dataFiltrada = dataFiltrada.filter(i => i.estado !== 'Finalizado');
    } else if (filtroEstadoActual === 'urgente') {
        dataFiltrada = dataFiltrada.filter(i => i.prioridad === 'Urgente' && i.estado !== 'Finalizado');
    } else if (filtroEstadoActual !== 'todas') {
        dataFiltrada = dataFiltrada.filter(i => i.estado === filtroEstadoActual);
    }
    
    if (categoria) dataFiltrada = dataFiltrada.filter(i => i.categoria === categoria);
    if (prioridad) dataFiltrada = dataFiltrada.filter(i => i.prioridad === prioridad);
    if (tecnico) dataFiltrada = dataFiltrada.filter(i => i.usuario_asignado === tecnico);
    
    renderizarLista(dataFiltrada);
    renderizarMarcadores(dataFiltrada);
}

function zoomToIncidencia(id) {
    const inc = incidenciasData.find(i => i.id === id);
    if (!inc) return;
    if (inc.estado === 'Finalizado') {
        mostrarNotificacionPopup('⏳ Esta incidencia está finalizada');
        return;
    }
    const lat = parseFloat(inc.latitud);
    const lon = parseFloat(inc.longitud);
    if (!lat || !lon || isNaN(lat) || isNaN(lon)) return;

    if (anilloPulso && anilloPulso.parentNode) {
        anilloPulso.remove();
        anilloPulso = null;
    }

    if (moveEndHandler) {
        map.off('moveend', moveEndHandler);
        moveEndHandler = null;
    }

    const mostrarAnillo = function() {
        const pixelPos = map.latLngToContainerPoint([lat, lon]);
        
        anilloPulso = document.createElement('div');
        anilloPulso.className = 'pulse-ring';
        anilloPulso.style.left = pixelPos.x + 'px';
        anilloPulso.style.top = pixelPos.y + 'px';
        
        const mapContainer = document.getElementById('map');
        mapContainer.style.position = 'relative';
        mapContainer.appendChild(anilloPulso);
        
        setTimeout(() => {
            if (anilloPulso && anilloPulso.parentNode) {
                anilloPulso.remove();
                anilloPulso = null;
            }
        }, 1300);
    };

    map.setView([lat, lon], Math.max(map.getZoom(), 16), { animate: true, duration: 0.6 });

    setTimeout(() => {
        mostrarPopupFijo(inc);
    }, 300);

    moveEndHandler = function() {
        requestAnimationFrame(() => {
            mostrarAnillo();
        });
        if (moveEndHandler) {
            map.off('moveend', moveEndHandler);
            moveEndHandler = null;
        }
    };
    
    map.on('moveend', moveEndHandler);

    setTimeout(() => {
        if (!anilloPulso || !anilloPulso.parentNode) {
            const currentCenter = map.getCenter();
            const distance = map.distance(currentCenter, [lat, lon]);
            if (distance < 10) {
                mostrarAnillo();
            } else {
                map.setView([lat, lon], Math.max(map.getZoom(), 16), { animate: true, duration: 0.6 });
            }
        }
    }, 800);
}

function getRadiusForPriority(prioridad, estado) {
    if (estado === 'Finalizado') return 0;
    
    if (prioridad === 'Urgente') return 17;
    
    switch(prioridad) {
        case 'Alta': return 14;
        case 'Media': return 11;
        case 'Baja': return 8;
        default: return 8;
    }
}

function getBorderWeightForPriority(prioridad) {
    if (prioridad === 'Urgente') return 3.5;
    if (prioridad === 'Alta') return 2.5;
    return 2;
}

function renderizarMarcadores(data) {
    marcadores.forEach(m => { if (map) map.removeLayer(m); });
    marcadores = [];
    if (data.length === 0) return;
    const markers = [];
    data.forEach(inc => {
        const lat = parseFloat(inc.latitud);
        const lon = parseFloat(inc.longitud);
        if (!lat || !lon || isNaN(lat) || isNaN(lon)) return;
        
        if (inc.estado === 'Finalizado') return;
        
        const prioridad = inc.prioridad || 'Media';
        const estado = inc.estado || 'Sin asignar';
        const color = estadoColor[estado] || '#94a3b8';
        const radius = getRadiusForPriority(prioridad, estado);
        const borderWeight = getBorderWeightForPriority(prioridad);
        
        const marker = L.circleMarker([lat, lon], {
            radius: radius,
            fillColor: color,
            color: prioridad === 'Urgente' ? '#dc2626' : '#ffffff',
            weight: borderWeight,
            opacity: 1,
            fillOpacity: 0.9,
            className: prioridad === 'Urgente' ? 'marker-urgente' : ''
        });

        marker.on('click', function() {
            mostrarPopupFijo(inc);
        });

        markers.push(marker);
        marcadores.push(marker);
    });
    if (markers.length > 0) { L.featureGroup(markers).addTo(map); }
}

function verDetalle(id) {
    const inc = incidenciasData.find(i => i.id === id);
    if (!inc) return;
    if (inc.estado === 'Finalizado') {
        mostrarNotificacionPopup('⏳ Esta incidencia está finalizada');
        return;
    }
    const modal = document.getElementById('modalDetalle');
    document.getElementById('modalTitulo').textContent = `📌 ${inc.titulo || 'Sin título'}`;
    const estadoLabel = estadoDisplay[inc.estado] || inc.estado;
    const fecha = inc.fecha_reporte ? new Date(inc.fecha_reporte).toLocaleString('es-ES') : '';
    const icono = categoriaIconos[inc.categoria] || '📌';
    let html = `
        <div class="campo"><strong>Título:</strong> ${icono} ${inc.titulo || 'Sin título'}</div>
        ${inc.descripcion ? `<div class="campo"><strong>Descripción:</strong><br>${inc.descripcion}</div>` : ''}
        <div class="campo"><strong>Categoría:</strong> ${inc.categoria || 'Sin categoría'}</div>
        ${inc.subcategoria ? `<div class="campo"><strong>Subcategoría:</strong> ${inc.subcategoria}</div>` : ''}
        <div class="campo"><strong>Estado:</strong> ${estadoLabel}</div>
        <div class="campo"><strong>Fecha reporte:</strong> ${fecha}</div>
        <div class="campo"><strong>Prioridad:</strong> ${inc.prioridad || 'Media'}</div>
        <div class="campo"><strong>Usuario asignado:</strong> ${inc.usuario_asignado || 'Sin asignar'}</div>
        ${inc.observaciones ? `<div class="campo"><strong>Observaciones:</strong><br>${inc.observaciones}</div>` : ''}
        ${inc.foto_url && inc.foto_url.startsWith('http') ? `<div class="campo"><strong>Foto:</strong> <a href="#" onclick="abrirImagenAmpliada('${inc.foto_url}'); return false;" style="color:#3b82f6;text-decoration:underline;cursor:pointer;">Ver imagen ampliada 📷</a></div>` : ''}
    `;
    if (inc.estado !== 'Resuelto' && inc.estado !== 'Finalizado') {
        const nextState = inc.estado === 'Sin asignar' ? 'Pendiente' :
                          inc.estado === 'Pendiente' ? 'En proceso' :
                          inc.estado === 'En proceso' ? 'Resuelto' : null;
        if (nextState) {
            const stateLabels = {
                'Pendiente': '⏳ Pasar a Pendiente',
                'En proceso': '🔄 Pasar a En proceso',
                'Resuelto': '✅ Marcar Resuelta'
            };
            html += `
                <div class="acciones">
                    <button class="btn-proceso-modal" onclick="cambiarEstadoPopup(${inc.id}, '${nextState}')">
                        ${stateLabels[nextState] || '➡️ Avanzar estado'}
                    </button>
                    <button class="btn-cerrar-modal" onclick="cerrarModal()">Cerrar</button>
                </div>
            `;
        } else {
            html += `<div class="acciones"><button class="btn-cerrar-modal" onclick="cerrarModal()" style="flex:1;">Cerrar</button></div>`;
        }
    } else if (inc.estado === 'Resuelto') {
        html += `
            <div class="acciones">
                <button class="btn-proceso-modal" onclick="cambiarEstadoPopup(${inc.id}, 'Finalizado')" style="background: #6b7280;">
                    ✔️ Finalizar incidencia
                </button>
                <button class="btn-cerrar-modal" onclick="cerrarModal()">Cerrar</button>
            </div>
        `;
    } else {
        html += `<div class="acciones"><button class="btn-cerrar-modal" onclick="cerrarModal()" style="flex:1;">Cerrar</button></div>`;
    }
    document.getElementById('modalContenido').innerHTML = html;
    modal.classList.add('active');
}

function cerrarModal() { document.getElementById('modalDetalle').classList.remove('active'); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarModal(); });
document.getElementById('modalDetalle').addEventListener('click', function(e) { if (e.target === this) cerrarModal(); });

async function cargarIncidencias() {
    const lista = document.getElementById('listaIncidencias');
    lista.innerHTML = '<div class="loading"><span class="spinner"></span> Cargando incidencias...</div>';
    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/incidencias?select=*&order=fecha_reporte.desc`, {
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` }
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!data || data.length === 0) {
            lista.innerHTML = `<div class="empty-state"><span class="emoji">📭</span><p>No hay incidencias registradas</p></div>`;
            incidenciasData = [];
            actualizarContadores(incidenciasData);
            renderizarMarcadores(incidenciasData);
            return;
        }
        incidenciasData = data;
        actualizarContadores(incidenciasData);
        aplicarFiltros();
    } catch (error) {
        console.error('Error cargando incidencias:', error);
        lista.innerHTML = `<div class="empty-state"><span class="emoji">⚠️</span><p>Error al cargar incidencias: ${error.message}</p></div>`;
        incidenciasData = [];
        actualizarContadores(incidenciasData);
        renderizarMarcadores(incidenciasData);
    }
}

function mostrarPopupFijo(inc) {
    if (!inc) return;
    
    if (inc.estado === 'Finalizado') {
        mostrarNotificacionPopup('⏳ Esta incidencia está finalizada');
        return;
    }
    
    if (popupTimeout) {
        clearTimeout(popupTimeout);
        popupTimeout = null;
    }
    
    const container = document.getElementById('popupFijo');
    container.classList.remove('visible');
    
    popupTimeout = setTimeout(() => {
        popupIncidenciaId = inc.id;
        const titulo = document.getElementById('popupTitulo');
        const prioridadSelect = document.getElementById('popupPrioridadSelect');
        const body = document.getElementById('popupBody');

        const icono = categoriaIconos[inc.categoria] || '📌';
        titulo.textContent = `${icono} ${inc.titulo || 'Sin título'}`;

        const prioridad = inc.prioridad || 'Media';
        popupPrioridadActual = prioridad;
        prioridadSelect.value = prioridad;
        prioridadSelect.className = 'popup-prioridad-select prioridad-' + prioridad.toLowerCase();

        const formatDate = (dateStr) => {
            if (!dateStr) return '—';
            try {
                const d = new Date(dateStr);
                return d.toLocaleString('es-ES', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
            } catch {
                return dateStr;
            }
        };

        const asignadoActual = inc.usuario_asignado || 'Sin asignar';
        
        let emailActual = inc.email || '';
        if (!emailActual && asignadoActual !== 'Sin asignar') {
            for (const [email, data] of Object.entries(datosTecnicosMap)) {
                if (data.nombre === asignadoActual) {
                    emailActual = email;
                    break;
                }
            }
        }

        let telefonoActual = inc.telefono || '';
        if (!telefonoActual && emailActual) {
            telefonoActual = datosTecnicosMap[emailActual]?.telefono || '';
        }

        let opcionesTecnicos = `<option value="">Sin asignar</option>`;
        tecnicosData.forEach(t => {
            const selected = (t.email === emailActual) ? 'selected' : '';
            opcionesTecnicos += `<option value="${t.email}" ${selected}>${t.nombre}</option>`;
        });

        let botonesEstadoHTML = '';
        if (inc.estado === 'Pendiente') {
            botonesEstadoHTML = `
                <button class="btn-estado proceso" onclick="cambiarEstadoPopup(${inc.id}, 'En proceso')">
                    🔄 Pasar a En proceso
                </button>
            `;
        } else if (inc.estado === 'En proceso') {
            botonesEstadoHTML = `
                <button class="btn-estado resolver" onclick="cambiarEstadoPopup(${inc.id}, 'Resuelto')">
                    ✅ Resolver
                </button>
            `;
        } else if (inc.estado === 'Resuelto') {
            botonesEstadoHTML = `
                <button class="btn-estado finalizar" onclick="cambiarEstadoPopup(${inc.id}, 'Finalizado')">
                    ✔️ Finalizar incidencia
                </button>
            `;
        } else if (inc.estado === 'Sin asignar') {
            botonesEstadoHTML = `
                <button class="btn-estado proceso" onclick="cambiarEstadoPopup(${inc.id}, 'Pendiente')">
                    📌 Marcar como Pendiente
                </button>
            `;
        }

        let bodyHTML = `
            <div class="field">
                <span class="label">Categoría</span>
                <span class="value">${icono} ${inc.categoria || 'Sin categoría'}</span>
            </div>
            ${inc.subcategoria ? `
                <div class="field">
                    <span class="label">Subcategoría</span>
                    <span class="value">${inc.subcategoria}</span>
                </div>
            ` : ''}
            ${inc.descripcion ? `
                <div class="field">
                    <span class="label">Descripción</span>
                    <span class="value">${inc.descripcion}</span>
                </div>
            ` : ''}
            <div class="field">
                <span class="label">Fecha reporte</span>
                <span class="value">${formatDate(inc.fecha_reporte)}</span>
            </div>
            <div class="field">
                <span class="label">Asignado a</span>
                <span class="value">
                    <select class="asignado-select ${!emailActual ? 'sin-asignar' : ''}" 
                            id="asignadoSelectPopup"
                            onchange="actualizarTecnicoPopup(${inc.id}, this.value)">
                        ${opcionesTecnicos}
                    </select>
                </span>
            </div>
        `;

        if (emailActual || telefonoActual) {
            if (emailActual) {
                bodyHTML += `
                    <div class="field">
                        <span class="label">Email</span>
                        <span class="value">${emailActual}</span>
                    </div>
                `;
            }
            if (telefonoActual) {
                bodyHTML += `
                    <div class="field">
                        <span class="label">Teléfono</span>
                        <span class="value">${telefonoActual}</span>
                    </div>
                `;
            }
        }
        
        if (inc.foto_url && inc.foto_url.startsWith('http')) {
            bodyHTML += `
                <div class="foto-miniatura" onclick="abrirImagenAmpliada('${inc.foto_url}')" title="Haz clic para ampliar">
                    <img src="${inc.foto_url}" alt="Foto de la incidencia" />
                    <span class="zoom-hint">🔍 Ampliar</span>
                </div>
            `;
        }

        if (inc.observaciones) {
            bodyHTML += `
                <div class="field">
                    <span class="label">Observaciones</span>
                    <span class="value">${inc.observaciones}</span>
                </div>
            `;
        }

        if (botonesEstadoHTML) {
            bodyHTML += `
                <div class="acciones-popup">
                    ${botonesEstadoHTML}
                </div>
            `;
        }

        body.innerHTML = bodyHTML;
        container.classList.add('visible');
        
        popupTimeout = null;
    }, 200);
}

function cerrarPopupFijo() {
    const container = document.getElementById('popupFijo');
    container.classList.remove('visible');
    popupIncidenciaId = null;
    
    if (popupTimeout) {
        clearTimeout(popupTimeout);
        popupTimeout = null;
    }
}

function renderizarLista(data) {
    const lista = document.getElementById('listaIncidencias');
    if (data.length === 0) {
        lista.innerHTML = `<div class="empty-state"><span class="emoji">📭</span><p>No hay incidencias con estos filtros</p></div>`;
        return;
    }
    let html = '';
    data.forEach(inc => {
        const estado = inc.estado || 'Sin asignar';
        const estadoLabel = estadoDisplay[estado] || estado;
        const badgeClass = estadoBadgeClass[estado] || 'badge-Sin_asignar';
        const prioridad = inc.prioridad || 'Media';
        const prioridadBadge = prioridadBadgeClass[prioridad] || 'badge-Media';
        const icono = categoriaIconos[inc.categoria] || '📌';
        const fecha = inc.fecha_reporte ? new Date(inc.fecha_reporte).toLocaleDateString('es-ES') : '';
        const tecnico = inc.usuario_asignado || 'Sin asignar';
        const categoria = inc.categoria || 'Sin categoría';
        const subcategoria = inc.subcategoria || '';
        const tieneFoto = inc.foto_url && inc.foto_url.startsWith('http') ? '📷 ' : '';
        const isFinalizado = estado === 'Finalizado';
        html += `
            <div class="incidencia-item estado-${estado.replace(' ', '_')}" data-id="${inc.id}" onclick="${isFinalizado ? 'mostrarNotificacionPopup(\'⏳ Esta incidencia está finalizada\')' : `zoomToIncidencia(${inc.id})`}" style="${isFinalizado ? 'opacity: 0.5;' : ''}">
                <div class="titulo">
                    <span class="icono-titulo"><span>${icono}</span> ${tieneFoto}${inc.titulo || 'Sin título'}</span>
                    <span class="badges">
                        <span class="prioridad-badge ${prioridadBadge}">${prioridad}</span>
                        <span class="estado-badge ${badgeClass}">${estadoLabel}</span>
                    </span>
                </div>
                <div class="detalle">
                    <div class="fila">
                        <span class="categoria-tag">${categoria}</span>
                        ${subcategoria ? `<span class="subcategoria-tag">${subcategoria}</span>` : ''}
                    </div>
                    <div class="fila">
                        <span class="tecnico">👤 ${tecnico}</span>
                        <span class="fecha">📅 ${fecha}</span>
                    </div>
                </div>
            </div>
        `;
    });
    lista.innerHTML = html;
}

async function cambiarEstadoPopup(incidenciaId, nuevoEstado) {
    if (!incidenciaId) return;
    
    try {
        const updateData = {
            estado: nuevoEstado,
            fecha_actualizacion: new Date().toISOString()
        };
        
        if (nuevoEstado === 'Resuelto') {
            updateData.fecha_cierre = new Date().toISOString();
        }
        
        if (nuevoEstado === 'Finalizado') {
            updateData.fecha_cierre = new Date().toISOString();
        }
        
        const response = await fetch(`${SUPABASE_URL}/rest/v1/incidencias?id=eq.${incidenciaId}`, {
            method: 'PATCH',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(updateData)
        });
        
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        const inc = incidenciasData.find(i => i.id === incidenciaId);
        if (inc) {
            inc.estado = nuevoEstado;
            if (nuevoEstado === 'Resuelto' || nuevoEstado === 'Finalizado') {
                inc.fecha_cierre = new Date().toISOString();
            }
        }
        
        cerrarPopupFijo();
        await cargarIncidencias();
        
        const estadoLabel = estadoDisplay[nuevoEstado] || nuevoEstado;
        mostrarNotificacionPopup(`Estado actualizado a: ${estadoLabel}`);
        
    } catch (error) {
        console.error('Error cambiando estado:', error);
        mostrarNotificacionPopup('❌ Error al cambiar estado');
    }
}

async function actualizarTecnicoPopup(incidenciaId, email) {
    if (!incidenciaId) return;
    
    const nombre = email ? (datosTecnicosMap[email]?.nombre || null) : null;
    const telefono = email ? (datosTecnicosMap[email]?.telefono || null) : null;
    
    try {
        const updateData = {
            usuario_asignado: nombre,
            email: email || null,
            telefono: telefono || null,
            fecha_actualizacion: new Date().toISOString()
        };
        
        const response = await fetch(`${SUPABASE_URL}/rest/v1/incidencias?id=eq.${incidenciaId}`, {
            method: 'PATCH',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        });
        
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        const inc = incidenciasData.find(i => i.id === incidenciaId);
        if (inc) {
            inc.usuario_asignado = nombre;
            inc.email = email || null;
            inc.telefono = telefono || null;
        }
        
        const incActualizada = incidenciasData.find(i => i.id === incidenciaId);
        if (incActualizada) {
            mostrarPopupFijo(incActualizada);
        }
        
        aplicarFiltros();
        
        mostrarNotificacionPopup('Técnico actualizado correctamente');
        
    } catch (error) {
        console.error('Error actualizando técnico:', error);
        mostrarNotificacionPopup('❌ Error al actualizar técnico');
    }
}

function cambiarPrioridadPopupDesdeSelect() {
    const select = document.getElementById('popupPrioridadSelect');
    const nuevaPrioridad = select.value;
    const incidenciaId = popupIncidenciaId;
    
    if (!incidenciaId) return;
    
    select.className = 'popup-prioridad-select prioridad-' + nuevaPrioridad.toLowerCase();
    
    cambiarPrioridadPopup(incidenciaId, nuevaPrioridad);
}

async function cambiarPrioridadPopup(incidenciaId, nuevaPrioridad) {
    if (!incidenciaId) return;
    
    try {
        const updateData = {
            prioridad: nuevaPrioridad,
            fecha_actualizacion: new Date().toISOString()
        };
        
        const response = await fetch(`${SUPABASE_URL}/rest/v1/incidencias?id=eq.${incidenciaId}`, {
            method: 'PATCH',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': `Bearer ${SUPABASE_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        });
        
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        
        const inc = incidenciasData.find(i => i.id === incidenciaId);
        if (inc) {
            inc.prioridad = nuevaPrioridad;
        }
        
        const select = document.getElementById('popupPrioridadSelect');
        if (select) {
            select.value = nuevaPrioridad;
            select.className = 'popup-prioridad-select prioridad-' + nuevaPrioridad.toLowerCase();
        }
        
        popupPrioridadActual = nuevaPrioridad;
        
        aplicarFiltros();
        
        mostrarNotificacionPopup(`Prioridad actualizada a: ${nuevaPrioridad}`);
        
    } catch (error) {
        console.error('Error cambiando prioridad:', error);
        mostrarNotificacionPopup('❌ Error al cambiar prioridad');
    }
}

function mostrarNotificacionPopup(texto) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed; bottom: 90px; right: 370px; z-index: 2000;
        background: #0f172a; color: white; padding: 8px 16px;
        border-radius: 8px; font-size: 13px; font-weight: 500;
        box-shadow: 0 4px 16px rgba(0,0,0,0.3);
        animation: slideUp 0.3s ease;
        font-family: 'Inter', sans-serif;
    `;
    notif.textContent = texto;
    document.body.appendChild(notif);
    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transition = 'opacity 0.3s';
        setTimeout(() => notif.remove(), 300);
    }, 2500);
}

document.addEventListener('click', function(e) {
    const btn = document.getElementById('btnToggleLayer');
    const dropdown = document.getElementById('layerSelector');
    if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.remove('visible');
        layerSelectorVisible = false;
    }
});

window.onload = async function() {
    initMap();
    await cargarCategorias();
    cargarCategoriasEnSelects();
    await cargarSubcategorias();
    await cargarTecnicos();
    cargarTecnicosEnSelects();
    await cargarIncidencias();
    document.getElementById('check-osm').classList.add('visible');
};
window.addEventListener('resize', function() { if (map) map.invalidateSize(); });
