import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Region extends CustomTypeormEntityBase {
    static tableName = 'region';
    region_id = CustomTypeormFields.AutoPK({ db_column: 'region_id' });
    region_name = CustomTypeormFields.CharacterString({
        db_column: 'region_name',
    });
    country = CustomTypeormFields.CharacterString({ db_column: 'country' });
    notes = CustomTypeormFields.Text({ db_column: 'notes' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
