import { useMemo } from "react";
import {
    ArrayField,
    ChipField,
    DataTable,
    DateField,
    List,
    SingleFieldList,
    BooleanField,
    NumberField,
    ReferenceField,
    Show,
    SimpleShowLayout,
    TextField,
    ArrayInput,
    BooleanInput,
    DateInput,
    Edit,
    NumberInput,
    ReferenceInput,
    SimpleForm,
    SimpleFormIterator,
    TextInput,
    SelectInput,
    required,
    useRecordContext,
    BooleanInputProps,
    Create,
    CreateProps,
} from "react-admin";
import { Stack } from "@mui/material";

export const KnowledgeAssessmentList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="identification_name" />
            <DataTable.Col source="name" />
            <DataTable.Col
                source="questions"
                label="No. of Questions"
                render={(record) => record.questions?.length ?? 0}
            />
        </DataTable>
    </List>
);

export const KnowledgeAssessmentShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="name" />
            <TextField source="identification_name" />
            <ArrayField source="questions">
                <DataTable>
                    <DataTable.Col source="question">
                        <TextField source="question" />
                    </DataTable.Col>
                    <DataTable.Col
                        source="options"
                        label="No. of Options"
                        render={(record) => record.options?.length ?? 0}
                    />
                    <DataTable.Col source="question_type">
                        <TextField source="question_type" />
                    </DataTable.Col>
                    <DataTable.Col source="points">
                        <NumberField source="points" />
                    </DataTable.Col>
                </DataTable>
            </ArrayField>
        </SimpleShowLayout>
    </Show>
);

export const KnowledgeAssessmentCreate = (props: CreateProps) => (
    <Create {...props}>
        <SimpleForm>
            <TextInput source="name" />
            <TextInput source="identification_name" />
            <ArrayInput source="questions">
                <SimpleFormIterator>
                    <TextInput source="question" />
                    <Stack direction="row" gap={2}>
                        <SelectInput
                            source="question_type"
                            validate={required()}
                            choices={[
                                { id: "radio", name: "Radio" },
                                { id: "checkbox", name: "Checkbox" },
                            ]}
                        />
                        <NumberInput source="points" />
                    </Stack>
                    <ArrayInput source="options">
                        <SimpleFormIterator inline fullWidth={false}>
                            <TextInput source="value" />
                            <BooleanInput source="is_correct" label="Correct" />
                        </SimpleFormIterator>
                    </ArrayInput>
                </SimpleFormIterator>
            </ArrayInput>
        </SimpleForm>
    </Create>
);

export const KnowledgeAssessmentEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="name" />
            <TextInput source="identification_name" />
            <ArrayInput source="questions">
                <SimpleFormIterator>
                    <TextInput source="question" />
                    <Stack direction="row" gap={2}>
                        <SelectInput
                            source="question_type"
                            validate={required()}
                            choices={[
                                { id: "radio", name: "Radio" },
                                { id: "checkbox", name: "Checkbox" },
                            ]}
                        />
                        <NumberInput source="points" />
                    </Stack>
                    <ArrayInput source="options">
                        <SimpleFormIterator inline fullWidth={false}>
                            <TextInput source="value" />
                            <BooleanInput source="is_correct" label="Correct" />
                        </SimpleFormIterator>
                    </ArrayInput>
                </SimpleFormIterator>
            </ArrayInput>
        </SimpleForm>
    </Edit>
);
