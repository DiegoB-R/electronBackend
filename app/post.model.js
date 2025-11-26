import { Model, DataTypes } from 'sequelize';

import { DatabaseConfig } from '../config/database.config.js';

export class PostModel extends Model {}

PostModel.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  users_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  comment: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize: DatabaseConfig,
  modelName: 'post',
  tableName: 'post',
  timestamps: false,
});