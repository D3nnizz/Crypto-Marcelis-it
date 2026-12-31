// DCA-calculator. De rekenlogica in berekenDca() is overgenomen van de oude site
// (crypto.marcelis.it/tools), met één verschil:
// de inleg heeft twee decimalen in plaats van nul.
function berekenDca(v) {
  var fee = v.fee / 100;
  var stoploss = v.stoploss / 100;
  var takeprofit = v.takeprofit / 100;

  var prijs2 = v.prijs * (1 - v.bijkoop1_daling / 100);
  var stappen = [
    { fase: 'Eerste aankoop', prijs: v.prijs, inleg: v.inleg },
    { fase: '1e bijkoop', prijs: prijs2, inleg: v.inleg * v.bijkoop1_multiplier },
    { fase: '2e bijkoop', prijs: prijs2 * (1 - v.bijkoop2_daling / 100), inleg: v.inleg * v.bijkoop2_multiplier }
  ];

  var totaalMunten = 0;
  var totaalInleg = 0;
  return stappen.map(function (s) {
    totaalMunten += s.inleg * (1 - fee) / s.prijs;
    totaalInleg += s.inleg;
    var gemiddelde = totaalInleg / totaalMunten;
    var breakeven = gemiddelde / (1 - fee); // inclusief de fee bij verkoop
    return {
      fase: s.fase,
      prijs: s.prijs.toFixed(8),
      inleg: s.inleg.toFixed(2),
      aantalMunten: totaalMunten.toFixed(8),
      gemiddeldePrijs: gemiddelde.toFixed(8),
      breakeven: breakeven.toFixed(8),
      takeProfit: (breakeven * (1 + takeprofit)).toFixed(8),
      stopLoss: (gemiddelde * (1 - stoploss)).toFixed(8)
    };
  });
}

(function () {
  var vorm = document.getElementById('rekenvorm');
  if (!vorm) return;
  var uitkomsten = document.getElementById('uitkomsten');
  var fout = document.getElementById('rekenfout');
  var velden = vorm.querySelectorAll('input[type="number"]');

  // 1234.5 wordt 1.234,5: zelfde cijfers, Nederlandse notatie
  function nl(tekst) {
    var delen = tekst.split('.');
    delen[0] = delen[0].replace(/\B(?=(\d{3})+$)/g, '.');
    return delen.join(',');
  }

  function werkBij() {
    var invoer = {};
    velden.forEach(function (veld) { invoer[veld.id] = parseFloat(veld.value); });
    var rijen = berekenDca(invoer);

    var geldig = rijen.every(function (rij) {
      return Object.keys(rij).every(function (k) { return k === 'fase' || isFinite(rij[k]); });
    });
    fout.hidden = geldig;
    uitkomsten.hidden = !geldig;
    if (!geldig) return;

    rijen.forEach(function (rij, i) {
      uitkomsten.children[i].querySelectorAll('[data-veld]').forEach(function (dd) {
        var naam = dd.dataset.veld;
        dd.textContent = (naam === 'aantalMunten' ? '' : '$\u00a0') + nl(rij[naam]);
      });
    });
  }

  vorm.addEventListener('input', werkBij);
  vorm.addEventListener('submit', function (e) { e.preventDefault(); });
  werkBij();
})();
