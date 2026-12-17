import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Opportunity extends CustomTypeormEntityBase {
    static tableName = 'opportunity';
    opportunity_id = CustomTypeormFields.AutoPK({
        db_column: 'opportunity_id',
    });
    location = CustomTypeormFields.CharacterString({ db_column: 'location' });
    title = CustomTypeormFields.CharacterString({ db_column: 'title' });
    pathway_id = CustomTypeormFields.FK({
        model_name: 'pathway',
        db_column: 'pathway_id',
    });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
