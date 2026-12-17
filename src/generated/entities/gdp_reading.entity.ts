import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class GdpReading extends CustomTypeormEntityBase {
    static tableName = 'gdp_reading';
    gdp_reading_id = CustomTypeormFields.AutoPK({
        db_column: 'gdp_reading_id',
    });
    gdp_pct_change = CustomTypeormFields.CharacterString({
        db_column: 'gdp_pct_change',
    });
    period = CustomTypeormFields.CharacterString({ db_column: 'period' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
