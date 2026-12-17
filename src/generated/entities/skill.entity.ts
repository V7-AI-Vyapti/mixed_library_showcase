import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Skill extends CustomTypeormEntityBase {
    static tableName = 'skill';
    skill_id = CustomTypeormFields.AutoPK({ db_column: 'skill_id' });
    skill_name = CustomTypeormFields.CharacterString({
        db_column: 'skill_name',
    });
    description = CustomTypeormFields.Text({ db_column: 'description' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
