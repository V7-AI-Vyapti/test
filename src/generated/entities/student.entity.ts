import { CustomTypeormEntityBase, CustomTypeormFields } from '@vyapti/core';
export class Student extends CustomTypeormEntityBase {
    static tableName = 'student';
    student_id = CustomTypeormFields.AutoPK({ db_column: 'student_id' });
    enrollmentDate = CustomTypeormFields.CharacterString({
        db_column: 'enrollmentDate',
    });
    email = CustomTypeormFields.CharacterString({ db_column: 'email' });
    dateOfBirth = CustomTypeormFields.CharacterString({
        db_column: 'dateOfBirth',
    });
    lastName = CustomTypeormFields.CharacterString({ db_column: 'lastName' });
    firstName = CustomTypeormFields.CharacterString({ db_column: 'firstName' });
    studentId = CustomTypeormFields.Integer({ db_column: 'studentId' });
    metadata = CustomTypeormFields.JSON({ db_column: 'metadata' });
    isActive = CustomTypeormFields.Boolean({ db_column: 'isActive' });
    deleted_at = CustomTypeormFields.Integer({
        db_column: 'deleted_at',
        null: true,
    });
}
