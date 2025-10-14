/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    ArrayField,
    ArrayInput,
    AutocompleteArrayInput,
    AutocompleteInput,
    Button,
    Create,
    CreateProps,
    DataTable,
    DateField,
    DateInput,
    Edit,
    EmailField,
    ImageField,
    ImageInput,
    List,
    NumberField,
    NumberInput,
    ReferenceArrayField,
    ReferenceArrayInput,
    ReferenceField,
    ReferenceInput,
    required,
    RichTextField,
    SaveButton,
    SelectArrayInput,
    SelectInput,
    Show,
    SimpleForm,
    SimpleFormIterator,
    SimpleShowLayout,
    TabbedForm,
    TabbedFormTabs,
    TextArrayInput,
    TextField,
    TextInput,
    Toolbar,
    useCreate,
    useEditContext,
    useNotify,
    useRedirect,
    useRefresh,
    useUpdate,
} from "react-admin";
import { useFormContext, useWatch } from "react-hook-form";
import { RichTextInput } from "ra-input-rich-text";
import { useState } from "react";

export const CourseList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="thumbnail.src" label="Thumbnail">
                <ImageField source="thumbnail.src" />
            </DataTable.Col>
            <DataTable.Col source="title" />
            <DataTable.NumberCol source="course_length" />
            <DataTable.Col source="mentor" />
            <DataTable.NumberCol source="final_price" />
            <DataTable.Col source="course_type" />
            <DataTable.Col source="createdAt">
                <DateField source="createdAt" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const CourseShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ImageField source="thumbnail.src" label="Thumbnail" />
            <TextField source="title" />
            <TextField source="short_description" />
            <TextField source="course_type" />
            <NumberField source="course_length" />
            <TextField source="license" />
            <TextField source="mentor" />
            <NumberField source="regular_price" />
            <NumberField source="final_price" />
            <RichTextField source="overview" />
            <TextField source="phone" />
            <EmailField source="email" />
            <TextField source="address" />
            <RichTextField source="map_url" />
            <ArrayField source="sections">
                <DataTable>
                    <DataTable.Col source="name">
                        <TextField source="name" />
                    </DataTable.Col>
                    <DataTable.Col source="lessons">
                        <ReferenceArrayField
                            source="lessons"
                            reference="lesson"
                        />
                    </DataTable.Col>
                    <DataTable.Col source="knowledge_test_id">
                        <ReferenceField
                            source="knowledge_test_id"
                            reference="knowledge_assessment"
                        />
                    </DataTable.Col>
                </DataTable>
            </ArrayField>
            <ArrayField source="locations">
                <DataTable>
                    <DataTable.Col source="city">
                        <TextField source="city" />
                    </DataTable.Col>
                    <DataTable.Col source="seats">
                        <ArrayField source="seats">
                            <DataTable>
                                <DataTable.Col source="date">
                                    <DateField source="date" />
                                </DataTable.Col>
                                <DataTable.Col source="available_seats">
                                    <NumberField source="available_seats" />
                                </DataTable.Col>
                                <DataTable.Col source="time_slot">
                                    <TextField source="time_slot" />
                                </DataTable.Col>
                            </DataTable>
                        </ArrayField>
                    </DataTable.Col>
                </DataTable>
            </ArrayField>
            <DateField source="createdAt" />
        </SimpleShowLayout>
    </Show>
);

const CustomToolbar = ({
    step,
    setStep,
}: {
    step: number;
    setStep: React.Dispatch<React.SetStateAction<number>>;
}) => {
    const { control } = useFormContext();
    const course_type = useWatch({ name: "course_type", control });

    return (
        <Toolbar
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            {step !== 0 && (
                <Button
                    type="button"
                    onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
                    size="large"
                    className="adjustBtn"
                >
                    Back
                </Button>
            )}
            <SaveButton
                alwaysEnable
                label={
                    step === 3
                        ? "Submit"
                        : step === 2 && course_type === "online"
                        ? "Submit"
                        : "Next"
                }
                transform={(data) => ({
                    ...data,
                    submittedFrom: course_type, // example: attach dynamic value
                })}
            />
        </Toolbar>
    );
};

const CreateStepForm = ({ step }: { step: number }) => {
    const renderSteps = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <SelectInput
                            source="course_type"
                            choices={[
                                { id: "online", name: "Online" },
                                { id: "offline", name: "Offline" },
                                { id: "hybrid", name: "Hybrid" },
                            ]}
                            optionText="name"
                            optionValue="id"
                            validate={required()}
                        />
                        <TextInput source="title" validate={[required()]} />
                        <TextInput
                            source="short_description"
                            validate={[required()]}
                        />
                        <NumberInput
                            source="course_length"
                            validate={[required()]}
                            helperText="Please the enter the course length in minutes"
                        />
                        <TextInput source="license" />
                        <TextInput source="mentor" validate={[required()]} />
                        <NumberInput
                            source="regular_price"
                            validate={[required()]}
                        />
                        <NumberInput
                            source="final_price"
                            validate={[required()]}
                        />
                        <ImageInput source="thumbnail" validate={[required()]}>
                            <ImageField source="src" />
                        </ImageInput>
                        <RichTextInput
                            source="overview"
                            validate={[required()]}
                        />
                    </>
                );
            case 2:
                return (
                    <ArrayInput source="sections">
                        <SimpleFormIterator inline>
                            <TextInput source="name" validate={[required()]} />
                            <ReferenceInput source="lessons" reference="lesson">
                                <AutocompleteArrayInput
                                    validate={[required()]}
                                    optionText="identification_name"
                                />
                            </ReferenceInput>
                            <ReferenceInput
                                source="knowledge_test_id"
                                reference="knowledge_assessment"
                            >
                                <AutocompleteInput
                                    validate={[required()]}
                                    optionText="identification_name"
                                />
                            </ReferenceInput>
                        </SimpleFormIterator>
                    </ArrayInput>
                );
            case 3:
                return (
                    <>
                        <ArrayInput source="locations" validate={required()}>
                            <SimpleFormIterator>
                                <TextInput
                                    source="city"
                                    validate={required()}
                                />
                                <ArrayInput
                                    source="seats"
                                    validate={required()}
                                >
                                    <SimpleFormIterator inline>
                                        <DateInput
                                            source="date"
                                            validate={required()}
                                        />
                                        <NumberInput
                                            source="available_seats"
                                            validate={required()}
                                        />
                                        <TextInput
                                            source="time_slot"
                                            validate={required()}
                                        />
                                    </SimpleFormIterator>
                                </ArrayInput>
                            </SimpleFormIterator>
                        </ArrayInput>
                        <TextInput source="address" validate={required()} />
                        <TextInput source="email" validate={required()} />
                        <TextInput source="map_url" validate={required()} />
                        <NumberInput source="phone" validate={required()} />
                    </>
                );
            default:
                return null;
        }
    };
    return renderSteps();
};

const CreateSmallForm = () => {
    const [step, setStep] = useState(1);
    const [create] = useCreate();
    const notify = useNotify();
    const redirect = useRedirect();
    const refresh = useRefresh();

    const handleSubmit = async (data: Partial<Record<string, any>>) => {
        if (step === 1 && data?.course_type === "online") {
            setStep(2);
        } else if (step === 1 && data?.course_type === "offline") {
            setStep(3);
        } else if (step < 3 && data?.course_type === "hybrid") {
            setStep(step + 1);
        } else {
            try {
                await create("course", { data });
                notify("Course added successfully");
                redirect("/course");
            } catch (err) {
                notify("Error updating course", { type: "error" });
            }
        }
    };

    return (
        <SimpleForm
            onSubmit={handleSubmit}
            toolbar={<CustomToolbar setStep={setStep} step={step} />}
        >
            <CreateStepForm step={step} />
        </SimpleForm>
    );
};

export const CourseCreate = (props: CreateProps) => {
    return (
        <Create {...props}>
            <CreateSmallForm />
        </Create>
    );
};

const EditSmallForm = () => {
    const [step, setStep] = useState(1);
    const [update] = useUpdate();
    const notify = useNotify();
    const redirect = useRedirect();
    const { record } = useEditContext();

    const handleSubmit = async (data: Partial<Record<string, any>>) => {
        if (step === 1 && data?.course_type === "online") {
            setStep(2);
        } else if (step === 1 && data?.course_type === "offline") {
            setStep(3);
        } else if (step < 3 && data?.course_type === "hybrid") {
            setStep(step + 1);
        } else {
            try {
                await update("course", {
                    id: record?.id,
                    data,
                    previousData: record,
                });
                notify("Course updated successfully");
                redirect("/course");
            } catch (err) {
                notify("Error updating course", { type: "error" });
            }
        }
    };

    return (
        <SimpleForm
            onSubmit={handleSubmit}
            toolbar={<CustomToolbar setStep={setStep} step={step} />}
        >
            <CreateStepForm step={step} />
        </SimpleForm>
    );
};

export const CourseEdit = () => {
    return (
        <Edit>
            <EditSmallForm />
        </Edit>
    );
};
