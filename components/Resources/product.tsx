import {
    List,
    DataTable,
    ReferenceField,
    ArrayField,
    SingleFieldList,
    ChipField,
    DateField,
    ImageField,
    NumberField,
    Show,
    SimpleShowLayout,
    TextField,
    ArrayInput,
    DateInput,
    Edit,
    NumberInput,
    ReferenceInput,
    SimpleForm,
    SimpleFormIterator,
    TextInput,
    ImageInput,
    Create,
    CreateProps,
} from "react-admin";

export const ProductResourceList = () => (
    <List>
        <DataTable>
            <DataTable.Col label="Product Image">
                <ImageField source="product_image.src" />
            </DataTable.Col>
            <DataTable.Col source="name" />
            <DataTable.Col source="category_id">
                <ReferenceField source="category_id" reference="category" />
            </DataTable.Col>
            <DataTable.Col source="product_code" />
            <DataTable.NumberCol source="regular_price" />
            <DataTable.NumberCol source="final_price" />
            <DataTable.Col source="createdAt">
                <DateField source="createdAt" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const ProductResourceShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ImageField source="product_image.src" label="Product Image" />
            <TextField source="name" />
            <ReferenceField source="category_id" reference="category" />
            <TextField source="product_code" />
            <NumberField source="regular_price" />
            <NumberField source="final_price" />
            <TextField source="description" />
            <ArrayField source="contents">
                <DataTable>
                    <DataTable.Col label="Image">
                        <ImageField source="image.src" />
                    </DataTable.Col>
                    <DataTable.Col source="name">
                        <TextField source="name" />
                    </DataTable.Col>
                    <DataTable.Col source="quantity">
                        <TextField source="quantity" />
                    </DataTable.Col>
                </DataTable>
            </ArrayField>
            <DateField source="createdAt" />
            <DateField source="updatedAt" />
        </SimpleShowLayout>
    </Show>
);

export const ProductResourceCreate = (props: CreateProps) => (
    <Create {...props}>
        <SimpleForm>
            <ImageInput source="product_image">
                <ImageField source="src" title="title" />
            </ImageInput>
            <TextInput source="name" />
            <TextInput source="description" />
            <ReferenceInput source="category_id" reference="category" />
            <TextInput source="product_code" />
            <NumberInput source="regular_price" />
            <NumberInput source="final_price" />
            <ArrayInput source="contents">
                <SimpleFormIterator inline>
                    <ImageInput source="image">
                        <ImageField source="src" title="title" />
                    </ImageInput>
                    <TextInput source="name" />
                    <TextInput source="quantity" />
                </SimpleFormIterator>
            </ArrayInput>
        </SimpleForm>
    </Create>
);

export const ProductResourceEdit = () => (
    <Edit>
        <SimpleForm>
            <ImageInput source="product_image">
                <ImageField source="src" title="title" />
            </ImageInput>
            <TextInput source="name" />
            <TextInput source="description" />
            <ReferenceInput source="category_id" reference="category" />
            <TextInput source="product_code" />
            <NumberInput source="regular_price" />
            <NumberInput source="final_price" />
            <ArrayInput source="contents">
                <SimpleFormIterator inline>
                    <ImageInput source="image">
                        <ImageField source="src" title="title" />
                    </ImageInput>
                    <TextInput source="name" />
                    <TextInput source="quantity" />
                </SimpleFormIterator>
            </ArrayInput>
        </SimpleForm>
    </Edit>
);
