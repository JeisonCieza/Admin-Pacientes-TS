/**
 * Este archivo se tiene que importar manualmente
 */
export interface Cita{
    [key: string]: string //Index Signature: es una caracterista que permite definir un tipo de dato 
                          //con propiedades que se pueden acceder mediante claves
    id: string;
    paciente: string;
    propietario: string;
    email: string;
    fecha: string;
    sintomas: string;
}

/**
 * ESTA ES LA FORMA RECOMENDADA‼
 */