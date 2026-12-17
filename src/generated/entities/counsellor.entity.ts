import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Counsellor extends CustomTypeormEntityBase {
    static tableName = 'counsellor';
    counsellor_id = CustomTypeormFields.AutoPK({ db_column: 'counsellor_id' });
    phone = CustomTypeormFields.CharacterString({ db_column: 'phone' });
    full_name = CustomTypeormFields.CharacterString({ db_column: 'full_name' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
