import {
    DataTable,
    DateField,
    List,
    NumberField,
    Show,
    SimpleShowLayout,
    TextField,
    DateInput,
    Edit,
    NumberInput,
    SimpleForm,
    TextInput,
    FileInput,
    FileField,
    Create,
    CreateProps,
} from "react-admin";
import { VideoInput, VideoPlayerField } from "../VideoPlayerField";

export const LessonList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="title" />
            <DataTable.Col source="identification_name" />
            <DataTable.NumberCol source="watch_length" />
            <DataTable.Col source="createdAt">
                <DateField source="createdAt" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const LessonShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <VideoPlayerField source="video_url.src" label="Video" />
            <TextField source="title" />
            <TextField source="identification_name" />
            <NumberField source="watch_length" />
            <DateField source="createdAt" />
        </SimpleShowLayout>
    </Show>
);

export const LessonCreate = (props: CreateProps) => (
    <Create {...props}>
        <SimpleForm>
            <VideoInput source="video_url" label="Video" />
            <TextInput source="title" />
            <TextInput source="identification_name" />
            <NumberInput source="watch_length" />
        </SimpleForm>
    </Create>
);

export const LessonEdit = () => (
    <Edit>
        <SimpleForm>
            <VideoInput source="video_url" label="Video" />
            <TextInput source="title" />
            <TextInput source="identification_name" />
            <NumberInput source="watch_length" />
        </SimpleForm>
    </Edit>
);
