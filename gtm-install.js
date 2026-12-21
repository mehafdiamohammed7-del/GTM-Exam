/* =====================================================================
   INSTALLATION DE GOOGLE TAG MANAGER — toutes les pages sauf installation.html
   ---------------------------------------------------------------------
   PARTIE 1 DE L'EXAMEN : collez l'ID de VOTRE conteneur GTM entre les
   guillemets ci-dessous (exemple : "GTM-ABC1234"), puis enregistrez.
   ===================================================================== */

var GTM_ID = "GTM-K55HD2N8";

/* ---------------------------------------------------------------------
   Ne modifiez pas la suite : c'est le code officiel de Google Tag Manager.
   --------------------------------------------------------------------- */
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
