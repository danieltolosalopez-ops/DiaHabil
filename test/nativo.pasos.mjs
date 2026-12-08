// Comportamiento de la app nativa (NATIVO=1 node test/probar.mjs public test/nativo.pasos.mjs /tmp/capturas).
export default async ({ ir, js, clic, escribir, esperar }) => {
  await ir(''); await js('localStorage.clear(); true'); await ir('');
  await escribir('#a-region', 'MD');
  await escribir('#tipo', 'subsanar');
  await escribir('#fecha', '2027-03-01');
  await clic('#btn-guardar');
  if (!(await js("document.querySelector('#g-nota').textContent.includes('9:00')"))) throw new Error('La nota de avisos nativos no aparece');
  await js("document.querySelector('#dlg-guardar').close('guardar')");
  await esperar(500);
  const avisos = await js("JSON.parse(localStorage.getItem('__avisos') || '[]').length");
  if (avisos !== 3) throw new Error('Esperaba 3 avisos programados y hay ' + avisos);
  // Botón Atrás: cierra diálogo, vuelve a la calculadora y por último sale.
  await clic('#btn-guardar');
  await js('window.__atras()'); await esperar(200);
  if (await js("document.querySelector('#dlg-guardar').open")) throw new Error('Atrás no cierra el diálogo');
  await clic('[data-vista="puentes"]');
  await js('window.__atras()'); await esperar(200);
  if (await js("document.querySelector('#vista-plazo').hidden")) throw new Error('Atrás no vuelve a la calculadora');
  await js('window.__atras()'); await esperar(200);
  if (!(await js("JSON.parse(localStorage.getItem('__llamadas')).some(l => l[1] === 'exitApp')"))) throw new Error('Atrás no sale de la app');
  // Al borrar el plazo se cancelan sus avisos
  await clic('[data-vista="mis"]');
  await js("window.confirm = () => true; true");
  await clic('[data-accion="borrar"]');
  await esperar(400);
  const quedan = await js("JSON.parse(localStorage.getItem('__avisos') || '[]').length");
  if (quedan !== 0) throw new Error('Quedan avisos de un plazo borrado: ' + quedan);
  // Con más de 20 plazos (60 avisos, el máximo) se programan los más cercanos aunque se guardaran los últimos.
  await js(`localStorage.setItem('dh.plazos', JSON.stringify([
    ...Array.from({ length: 20 }, (_, i) => ({ id: i + 1, titulo: 'Lejano ' + (i + 1), tipo: 'subsanar', notificacion: '2027-09-01', cantidad: 10, unidad: 'habiles', regimen: 'admin', electronicaSinAbrir: false, fin: '2027-09-15', creado: '2026-12-01' })),
    { id: 21, titulo: 'Cercano', tipo: 'subsanar', notificacion: '2027-02-01', cantidad: 10, unidad: 'habiles', regimen: 'admin', electronicaSinAbrir: false, fin: '2027-02-15', creado: '2026-12-01' },
  ])); localStorage.setItem('dh.siguienteId', '22'); true`);
  await ir(''); await esperar(800);
  const ids = await js("JSON.parse(localStorage.getItem('__avisos') || '[]').map(n => n.id)");
  if (ids.length !== 60) throw new Error('Esperaba 60 avisos programados y hay ' + ids.length);
  if (![211, 212, 213].every((id) => ids.includes(id))) throw new Error('Faltan los avisos del plazo más cercano');
};
