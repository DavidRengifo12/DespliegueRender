import { Table, Column, Model, DataType, PrimaryKey, BelongsToMany } from "sequelize-typescript";  
import { Inscripciones } from "./Inscripciones";
import { Usuario } from "./Usuario";

@Table({tableName: "Taller", timestamps:false})
export class Taller extends Model {
    @Column({primaryKey: true, autoIncrement: true})
    declare id_taller: number;

    @Column({type: DataType.STRING(250), allowNull: false})
    declare tipo_taller: string;

    @Column({type: DataType.STRING(255), allowNull: false})
    declare descripcion_taller: string;

    @Column({type: DataType.DATEONLY, allowNull: false})
    declare horario_taller: Date;

    
    @Column({type: DataType.INTEGER, allowNull: false})
    declare cupos_taller: number ;

    @BelongsToMany(() => Usuario, () => Inscripciones)
    declare usuario: Usuario[]
   
}