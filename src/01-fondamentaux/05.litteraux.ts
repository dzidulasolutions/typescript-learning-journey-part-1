type status = "actif" | "inactif" | "banni";

function afficherStatus(s:status): void {
    console.log("Le status de l'utilisateur est : " + s);
}

const status1 = "actif";
afficherStatus(status1);

let status2: status = "inactif";
afficherStatus(status2);

//cas d'erreur 
// let status3 = "banni";
// afficherStatus(status3); // avec let status3 peut etre assigné à une autre valeur de type string, donc cela provoquera une erreur de compilation il est préférable d'utiliser const pour les littéraux afin de garantir que la valeur reste constante et ne peut pas être modifiée ultérieurement ou preciser exactement le type comme let status2.
