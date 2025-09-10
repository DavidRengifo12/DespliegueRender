import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from "sequelize-typescript";
import { Usuario } from "./Usuario";
import { Taller } from "./Taller";

@Table({tableName: "Inscripciones", timestamps:false})
export class Inscripciones extends Model {
    @Column({primaryKey: true, autoIncrement: true})
    declare id_inscripcion: number;

    @ForeignKey(() => Usuario)
    @Column({type: DataType.INTEGER, allowNull: false})
    declare id_usuario: number;

    @ForeignKey(() => Taller)
    @Column({type: DataType.INTEGER, allowNull: false})
    declare id_taller: number;

    @Column({type: DataType.DATEONLY, allowNull: false})
    declare fecha_inscripcion: Date;

    @BelongsTo(() => Usuario)
    declare usuario: Usuario;

    @BelongsTo(() => Taller)
    declare taller: Taller;

   
}