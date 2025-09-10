import { Table, Column, Model, DataType, PrimaryKey, BelongsToMany } from "sequelize-typescript";
import { Inscripciones } from "./Inscripciones";
import { Taller } from "./Taller";


@Table({tableName: "Usuarios", timestamps: false})
export class Usuario extends Model {
    @Column({primaryKey: true, autoIncrement: true})
    declare id_usuario: number;

    @Column({type: DataType.STRING(100),allowNull: false})
    declare nombre: string;
  
    @Column({type: DataType.STRING(255), allowNull: true, unique:true})
    declare google_id: string | null; //Se agrego para el id generado por google

    @Column({type: DataType.STRING(500), allowNull:true}) //Se agrego para la imagen de perfil que tiene el usuario de google
    declare foto_perfil: string;

    @Column({type: DataType.STRING(100), allowNull: false})
    declare apellido: string

    @Column({type: DataType.STRING(100), allowNull: false})
    declare correo: string;

    @Column({type: DataType.STRING(255), allowNull: false})
    declare contrasena: string;

    @Column({type: DataType.STRING(20), allowNull: false})
    declare telefono: string;

    @Column({type: DataType.DATEONLY, allowNull: false})
    declare fecha_registro: Date;

    @Column({type: DataType.STRING(12), allowNull: true})
    declare token_verificacion: string | null;

    @BelongsToMany(() => Taller, () => Inscripciones)
    declare taller: Taller[]
}