import {
    DataTable,
    DateField,
    List,
    Show,
    SimpleShowLayout,
    TextField,
    DateInput,
    Edit,
    NumberInput,
    SimpleForm,
    TextInput,
    Create,
    CreateProps,
} from "react-admin";

export const CategoryResourceList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="name" />
            <DataTable.Col source="createdAt">
                <DateField source="createdAt" />
            </DataTable.Col>
            <DataTable.Col source="updatedAt">
                <DateField source="updatedAt" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const CategoryResourceShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="name" />
            <DateField source="createdAt" />
            <DateField source="updatedAt" />
        </SimpleShowLayout>
    </Show>
);

export const CategoryResourceCreate = (props: CreateProps) => (
    <Create {...props}>
        <SimpleForm>
            <TextInput source="name" />
        </SimpleForm>
    </Create>
);

export const CategoryResourceEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="name" />
        </SimpleForm>
    </Edit>
);
