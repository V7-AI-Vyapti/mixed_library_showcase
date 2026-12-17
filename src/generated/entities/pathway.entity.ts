import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Pathway extends CustomTypeormEntityBase {
    static tableName = 'pathway';
    pathway_id = CustomTypeormFields.AutoPK({ db_column: 'pathway_id' });
    status = CustomTypeormFields.CharacterString({ db_column: 'status' });
    goal = CustomTypeormFields.Text({ db_column: 'goal' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
