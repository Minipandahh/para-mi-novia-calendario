
// Día 9 · Restaurante debajo del mar.
const restaurantNine = (() => {
  const $ = id => document.getElementById(id);
  const section = $('restNine');
  const content = {
    restaurant: 'Restaurante El Mejol',
    welcome: `Bienvenida mi amor. Hoy tenemos una mesita reservada para nosotros.

Como sabes que me encanta comer contigo, te preparé nuestro propio restaurante. Pide todo lo que quieras yo invito. HSDHAHJDDASDA.`,
    mains: [
      ['Alitas picantes', 385],
      ['Hamburguesa', 320],
      ['Pizza', 460],
      ['Pasta', 340],
      ['Wrap', 295],
      ['Yaroa Super Especial de Alvis', 525]
    ],
    drinks: [
      ['Jugo de fresa', 145],
      ['Refresco', 120],
      ['Jugo de limon', 130],
      ['Jugo de Chinola', 145],
      ['Batida', 185]
    ],
    desserts: [
      ['Brownie', 170],
      ['Helado', 165],
      ['Cheesecake', 210],
      ['Donas', 150]
    ],
    receipt: 'Invita tu novio con mucho amor.',
    ending: `Waos mi amor, cómo me encanta comer contigo.

Espero que pronto podamos salir a comer juntitos y hablar de nuestras locuras como siempre.

Te amo muchísimo mi princesa.`
  };
  const groups = [
    ['restMains','principal',content.mains],
    ['restDrinks','bebida',content.drinks],
    ['restDesserts','postre',content.desserts]
  ];

  function money(v){ return new Intl.NumberFormat('es-DO',{style:'currency',currency:'DOP',maximumFractionDigits:2}).format(v); }
  function populate(){
    $('restTitle').textContent = content.restaurant;
    $('restNameBill').textContent = content.restaurant;
    $('restWelcome').textContent = content.welcome;
    $('restReceipt').textContent = content.receipt;
    $('restEnding').textContent = content.ending;
    groups.forEach(([id,name,list]) => {
      const host = $(id); host.replaceChildren();
      list.forEach(([label,price], idx) => {
        const wrap = document.createElement('label');
        wrap.className = 'rest-option';
        wrap.innerHTML = `<input type="checkbox" name="${name}" value="${idx}"><span>${label}</span><small>${money(price)}</small>`;
        host.append(wrap);
      });
    });
  }
  function selectedItems(){
    const out = [];
    groups.forEach(([id, kind, list]) => {
      $(id).querySelectorAll('input:checked').forEach(input => {
        const [name, price] = list[Number(input.value)];
        out.push({kind, name, price});
      });
    });
    return out;
  }
  function reset(){
    groups.forEach(([id]) => $(id).querySelectorAll('input').forEach(i => i.checked = false));
    $('restLines').innerHTML = '<p class="empty">Elige tus platos, bebidas y postres, mi amor.</p>';
    $('restTotal').textContent = 'RD$0.00';
    $('restBill').hidden = true;
  }
  function renderBill(){
    const items = selectedItems();
    const lines = $('restLines');
    lines.replaceChildren();
    let total = 0;
    if (!items.length) {
      const p = document.createElement('p');
      p.className = 'empty';
      p.textContent = 'Escoge al menos una cosita del menú, mi amor.';
      lines.append(p);
      $('restBill').hidden = false;
      $('restTotal').textContent = 'RD$0.00';
      $('restBill').focus({preventScroll:true});
      return;
    }
    items.forEach(item => {
      total += item.price;
      const row = document.createElement('div');
      row.className = 'rest-line';
      row.innerHTML = `<div><strong>${item.name}</strong><small>${item.kind}</small></div><span>${money(item.price)}</span>`;
      lines.append(row);
    });
    $('restTotal').textContent = money(total);
    $('restBill').hidden = false;
    $('restBill').focus({preventScroll:true});
    $('restBill').scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  $('restServe').addEventListener('click', () => { if (!section.hidden) renderBill(); });
  $('restReset').addEventListener('click', () => { if (!section.hidden) reset(); });
  return {
    show(){ section.hidden = false; populate(); reset(); },
    hide(){ section.hidden = true; }
  };
})();
