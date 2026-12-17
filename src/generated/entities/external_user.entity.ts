import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class ExternalUser extends CustomTypeormEntityBase {
    static tableName = 'external_user';
    external_user_id = CustomTypeormFields.AutoPK({
        db_column: 'external_user_id',
    });
    website = CustomTypeormFields.CharacterString({ db_column: 'website' });
    email = CustomTypeormFields.CharacterString({ db_column: 'email' });
    phone = CustomTypeormFields.CharacterString({ db_column: 'phone' });
    full_name = CustomTypeormFields.CharacterString({ db_column: 'full_name' });
    external_id = CustomTypeormFields.Integer({ db_column: 'external_id' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
