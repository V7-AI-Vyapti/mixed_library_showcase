import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Qualification extends CustomTypeormEntityBase {
    static tableName = 'qualification';
    qualification_id = CustomTypeormFields.AutoPK({
        db_column: 'qualification_id',
    });
    qualification_name = CustomTypeormFields.CharacterString({
        db_column: 'qualification_name',
    });
    level = CustomTypeormFields.Integer({ db_column: 'level' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
