import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Assessment extends CustomTypeormEntityBase {
    static tableName = 'assessment';
    assessment_id = CustomTypeormFields.AutoPK({ db_column: 'assessment_id' });
    answers = CustomTypeormFields.Text({ db_column: 'answers' });
    score = CustomTypeormFields.Decimal({ db_column: 'score' });
    worker_id = CustomTypeormFields.FK({
        model_name: 'worker',
        db_column: 'worker_id',
    });
    passed = CustomTypeormFields.Boolean({ db_column: 'passed' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
