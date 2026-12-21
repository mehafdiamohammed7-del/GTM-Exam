/* =====================================================================
   MES TAGS — votre fichier pour la partie 3 de l'examen (e-commerce)
   ---------------------------------------------------------------------
   Ce fichier est chargé sur toutes les pages de la boutique.
   Écrivez ici vos crochets shopHooks et vos dataLayer.push.
   La liste des crochets est en annexe du sujet (examen.html).

   Rappels :
   - commencez chaque crochet par un console.log(data) ;
   - une seule erreur dans ce fichier bloque TOUT le fichier :
     ouvrez la console (F12) si plus rien ne remonte.
   ===================================================================== */
window.dataLayer = window.dataLayer || [];
window.shopHooks = window.shopHooks || {};


/* ---------- Écrivez votre code ci-dessous ---------- */

* Le dictionnaire : vocabulaire de la boutique → vocabulaire GA4 */
function versItem(x) {
  return {
    item_id: x.sku,
    item_name: x.name,
    item_brand: x.brand,
    item_category: x.category,
    item_variant: x.size,       // vide quand on regarde un produit sans taille choisie
    price: x.price,
    quantity: x.quantity || 1   // 1 par défaut
  };
}

/* Vue d'un produit */
shopHooks.viewItem = function (data) {
  dataLayer.push({ ecommerce: null });
  dataLayer.push({
    event: "view_item",
    ecommerce: {
      currency: "EUR",
      value: data.product.price,
      items: [versItem(data.product)]
    }
  });
};
