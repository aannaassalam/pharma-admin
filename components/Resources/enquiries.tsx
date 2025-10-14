import {
    List,
    DataTable,
    EmailField,
    DateField,
    NumberField,
    Show,
    SimpleShowLayout,
    TextField,
} from "react-admin";

export const OnsiteRestockingEnquiryList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="first_name" />
            <DataTable.Col source="last_name" />
            <DataTable.Col source="email">
                <EmailField source="email" />
            </DataTable.Col>
            <DataTable.NumberCol source="phone" />
            <DataTable.Col source="business_name" />
            <DataTable.NumberCol source="number_of_employees" />
            <DataTable.Col source="createdAt">
                <DateField source="createdAt" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const OnsiteRestockingEnquiryShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="first_name" />
            <TextField source="last_name" />
            <EmailField source="email" />
            <TextField source="phone" />
            <NumberField
                source="booking_contact_details.portable_workplace_kits"
                label="Portable kits"
            />
            <TextField source="business_name" />
            <TextField source="postcode" />
            <NumberField source="number_of_employees" />
            <DateField source="createdAt" />
            <DateField source="updatedAt" />
        </SimpleShowLayout>
    </Show>
);

export const OnsiteCourseBookingEnquiryList = () => (
    <List>
        <DataTable>
            <DataTable.Col
                source="booking_contact_details.contact_name"
                label="Contact name"
            />
            <DataTable.Col source="course_name" />
            <DataTable.Col source="training_address.unit_number" />
            <DataTable.Col source="organization_name" />
            <DataTable.Col source="preferred_course_date">
                <DateField source="preferred_course_date" />
            </DataTable.Col>
            <DataTable.Col source="onsite_induction_required" />
            <DataTable.Col source="createdAt">
                <DateField source="createdAt" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const OnsiteCourseBookingEnquiryShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <DateField source="training_address.unit_number" />
            <TextField
                source="booking_contact_details.contact_name"
                label="Booking Contact name"
            />
            <TextField
                source="booking_contact_details.contact_number"
                label="Booking Contact number"
            />
            <EmailField
                source="booking_contact_details.email"
                label="Booking Contact email"
            />
            <TextField
                source="all_hour_contact_details.contact_name"
                label="All hour Contact name"
            />
            <TextField
                source="all_hour_contact_details.contact_number"
                label="All hour Contact number"
            />
            <EmailField
                source="all_hour_contact_details.email"
                label="All hour Contact email"
            />
            <TextField source="organization_name" />
            <DateField source="preferred_course_date" />
            <TextField source="course_name" />
            <TextField source="onsite_induction_required" />
            <DateField source="other_enquiries" />
            <DateField source="createdAt" />
        </SimpleShowLayout>
    </Show>
);

export const WorkplaceEnquiryList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="first_name" />
            <DataTable.Col source="last_name" />
            <DataTable.Col source="phone" />
            <DataTable.Col source="email">
                <EmailField source="email" />
            </DataTable.Col>
            <DataTable.Col source="business_name" />
            <DataTable.Col source="createdAt">
                <DateField source="createdAt" />
            </DataTable.Col>
        </DataTable>
    </List>
);

export const WorkplaceEnquiryShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="first_name" />
            <TextField source="last_name" />
            <TextField source="business_name" />
            <TextField source="phone" />
            <EmailField source="email" />
            <TextField source="postcode" />
            <NumberField source="number_of_employees" />
            <TextField source="Have you previously completed a Workplace First Aid Assessment?" />
            <TextField source="Is your workplace high or low risk?" />
            <TextField source="Do you have sufficient first aiders in your workplace?" />
            <TextField source="Do you have sufficient first aid kits in your workplace, including vehicles?" />
            <TextField source="Do all first aiders in your workplace have current first aid qualifications?" />
            <TextField source="Does your workplace have adequate and visible first aid signage?" />
            <TextField source="Does your workplace have a current set of first aid procedures?" />
            <TextField source="Does your workplace run regular first aid drills?" />
            <TextField source="Does your workplace have a Defibrillator (AED)?" />
            <DateField source="createdAt" />
        </SimpleShowLayout>
    </Show>
);
