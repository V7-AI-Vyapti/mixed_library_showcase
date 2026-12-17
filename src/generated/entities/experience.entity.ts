import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Experience extends CustomTypeormEntityBase {
    static tableName = 'experience';
    experience_id = CustomTypeormFields.AutoPK({ db_column: 'experience_id' });
    title = CustomTypeormFields.CharacterString({ db_column: 'title' });
    years = CustomTypeormFields.Integer({ db_column: 'years' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
