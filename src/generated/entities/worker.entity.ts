import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Worker extends CustomTypeormEntityBase {
    static tableName = 'worker';
    worker_id = CustomTypeormFields.AutoPK({ db_column: 'worker_id' });
    skill = CustomTypeormFields.CharacterString({ db_column: 'skill' });
    phone = CustomTypeormFields.CharacterString({ db_column: 'phone' });
    full_name = CustomTypeormFields.CharacterString({ db_column: 'full_name' });
    active = CustomTypeormFields.Boolean({ db_column: 'active' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
