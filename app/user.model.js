import { Model, DataTypes } from 'sequelize'; 

import { DatabaseConfig } from '../config/database.config.js'; 

 

export class UserModel extends Model {} 

 

UserModel.init({ 

    id: { 

        type: DataTypes.INTEGER, 

        autoIncrement: true, 

        primaryKey: true 

      }, 

      nombre: { 

        type: DataTypes.STRING(150), 

        allowNull: true, 

      }, 

      apellido: { 

        type: DataTypes.STRING(150),

        allowNull: true, 

      }, 

    correo: { 

        type: DataTypes.STRING(250), 

        allowNull: false, 

        unique: { msg: 'Email already in use' }, 

        validate: { 

          isEmail: { msg: 'Must be a valid email address' } 

        } 

      }, 

    password: { 

        type: DataTypes.STRING(255), 

        allowNull: false, 

        validate: { 

          len: { args: [8, 250], msg: 'Password must be at least 8 characters' } 

        } 

      }, 

    status: { 

        type: DataTypes.TINYINT, 

        allowNull: true 

    }, 

}, { 

  sequelize: DatabaseConfig, 

  modelName: 'users', 

  tableName: 'users', 

  timestamps: false, 
});