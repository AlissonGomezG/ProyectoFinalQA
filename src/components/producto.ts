export type ProductCategory =
    | "frutas"
    | "verduras"
    | "bebidas"
    | "limpieza"
    | "lacteos"
    | "panaderia"
    | "snacks"
    | "abarrotes";

export interface Producto{
    id: number;
    nombre: string;
    precio: number;
    image: string;
    cantidad: number;
    categoria: ProductCategory;
};

    export const productos: Producto[] = [
        { id: 1, 
        nombre: "Aceite", 
        precio: 10.99, 
        image: "aceite.webp", 
        cantidad: 20,
        categoria: "abarrotes"
    },

    { id: 2, 
        nombre: "Arroz", 
        precio: 15.49, 
        image: "arroz.webp", 
        cantidad: 50,
        categoria: "abarrotes"
    },

    { id: 3, 
        nombre: "Banano", 
        precio: 2.99, 
        image: "banano.webp", 
        cantidad: 30,
        categoria: "frutas"
    },
    { id: 4, 
        nombre: "Brocoli", 
        precio: 7.99, 
        image: "brocoli.webp", 
        cantidad: 10,
        categoria: "verduras"
    },
    { id: 5, 
        nombre: "Cafe", 
        precio: 12.99, 
        image: "cafe.webp", 
        cantidad: 20,
        categoria: "bebidas"
    },
    { id: 6, 
        nombre: "Cereal", 
        precio: 7.99, 
        image: "cereal.webp", 
        cantidad: 10,
        categoria: "snacks"
    },
    { id: 7, 
        nombre: "Cloro", 
        precio: 7.99, 
        image: "cloro.webp", 
        cantidad: 20,
        categoria: "limpieza"
    },

    { id: 8,
        nombre: "Fresa",
        precio: 9.99,
        image: "fresa.webp",
        cantidad: 12,
        categoria: "frutas"
    },
    { id: 9,
        nombre: "Frijoles",
        precio: 9.99,
        image: "frijoles.webp",
        cantidad: 40,
        categoria: "abarrotes"
    },
    { id: 10,
        nombre: "Galleta",
        precio: 9.99,
        image: "galleta.webp",
        cantidad: 10,
        categoria: "snacks"
    },
    { id: 11,
        nombre: "Jabon",
        precio: 9.99,
        image: "jabon.webp",
        cantidad: 30,
        categoria: "limpieza"
    },
    { id: 12,
        nombre: "Suavitel",
        precio: 9.99,
        image: "suavitel.webp",
        cantidad: 9,
        categoria: "limpieza"
    },
    { id: 13,
        nombre: "Tortillas",
        precio: 9.99,
        image: "tortillas.webp",
        cantidad: 13,
        categoria: "panaderia"
    },
    { id: 14,
        nombre: "Zanahoria",
        precio: 9.99,
        image: "zanahoria.webp",
        cantidad: 20,
        categoria: "verduras"
    },

];
