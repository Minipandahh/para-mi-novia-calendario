const unlock = Date.parse('2026-12-01T00:00:00-04:00');
const $ = id => document.getElementById(id);
let checking = false, opening = false;
const target = new URL('./calendario.html', location.href);
async function check() {
    if (checking || opening || Date.now() < unlock)
        return;
    checking = true;
    $('status').textContent = 'La sorpresa se abrirá cuando esté lista. ♡';
    try {
        const response = await fetch(target.href + '?v=' + Date.now(), { method: 'HEAD', cache: 'no-store' });
        if (response.ok && !response.redirected) {
            opening = true;
            $('status').textContent = '¡Tu primer tesoro está listo! ♡';
            target.searchParams.set('v', '20261203-r4');
            location.replace(target.href);
        }
    }
    catch (e) { }
    finally {
        checking = false;
    }
}
function tick() {
    const t = Math.max(0, Math.ceil((unlock - Date.now()) / 1000));
    [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60].forEach((v, i) => $(['d', 'h', 'm', 's'][i]).textContent = String(v).padStart(2, '0'));
    if (t === 0 && !opening)
        $('status').textContent = 'La sorpresa se abrirá cuando esté lista. ♡';
}
tick();
check();
setInterval(tick, 1000);
setInterval(check, 5000);
