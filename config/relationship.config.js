import { UserModel } from '../app/user.model.js';
import { PostModel } from '../app/post.model.js';

export class RelationshipConfig {

    initRelationships() {

    UserModel.hasMany(PostModel, { foreignKey: 'users_id' });
    PostModel.belongsTo(UserModel, { foreignKey: 'id' });
    }

}
