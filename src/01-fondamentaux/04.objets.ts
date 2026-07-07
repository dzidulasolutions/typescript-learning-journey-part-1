type utilisateur = {
    id: string;
    nom: string;
    age?: number; // Le point d'interrogation indique que la propriété est optionnelle mais peut être présente de type number.
    email: string;
    readonly dateInscription: Date; // en utilisant le mot-clé readonly, on indique que la propriété ne peut pas être modifiée après l'initialisation de l'objet. Cela garantit que la date d'inscription reste constante une fois définie.
    estConnecte: boolean;
}

const utilisateur1: utilisateur = {
    id: "1",
    nom: "koffi",
    age: 30,
    email: "koffi@example.com",
    dateInscription: new Date("2023-01-01"),
    estConnecte: true
};

const utilisateur2: utilisateur = {
    id: "2",
    nom: "amina",
    email: "amina@example.com",
    dateInscription: new Date("2023-01-02"),
    estConnecte: false
};

// utilisateur1.dateInscription = new Date("2023-02-01"); // Erreur : La propriété 'dateInscription' est en lecture seule et ne peut pas être modifiée.

type utilisateur1 = {
    age: number;
}
type utilisateur2 = {
    email?: string | undefined;
}


type rang = { [key: string]: number }; // veut dire que l'objet rang peut avoir des clés de type string et des valeurs de type number. Cela permet de créer un objet avec des propriétés dynamiques, où les noms des propriétés peuvent varier, mais les valeurs doivent être des nombres.
type role = Record<"Admin" | "User" | "Guest", boolean>; // veut dire que l'objet role doit avoir exactement trois propriétés : "Admin", "User" et "Guest", et que les valeurs associées à ces propriétés doivent être de type boolean. Cela garantit que l'objet role a une structure fixe avec des clés spécifiques et des valeurs booléennes.

const rang1: rang = {
    "koffi": 1,
    "amina": 2,
    "dzidula": 3,
    guest: 4
}; 


const role1: role = {
    Admin: true,
    User: false,
    Guest: true
};
