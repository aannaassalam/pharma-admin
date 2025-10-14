import {
    CategoryResourceCreate,
    CategoryResourceEdit,
    CategoryResourceList,
    CategoryResourceShow,
} from "@/components/Resources/category";
import {
    Admin,
    DataProvider,
    EditGuesser,
    ListGuesser,
    Resource,
    ShowGuesser,
    withLifecycleCallbacks,
} from "react-admin";
import jsonServerProvider from "ra-data-json-server";
import { baseUrl } from "@/api/endpoints";
import axios from "axios";
import {
    ProductResourceCreate,
    ProductResourceEdit,
    ProductResourceList,
    ProductResourceShow,
} from "@/components/Resources/product";
import {
    OnsiteCourseBookingEnquiryList,
    OnsiteCourseBookingEnquiryShow,
    OnsiteRestockingEnquiryList,
    OnsiteRestockingEnquiryShow,
    // VolunteerEnquiryList,
    WorkplaceEnquiryList,
    WorkplaceEnquiryShow,
} from "@/components/Resources/enquiries";
import {
    CourseCreate,
    CourseEdit,
    CourseList,
    CourseShow,
} from "./Resources/course";
import {
    LessonCreate,
    LessonEdit,
    LessonList,
    LessonShow,
} from "@/components/Resources/lesson";
import {
    KnowledgeAssessmentCreate,
    KnowledgeAssessmentEdit,
    KnowledgeAssessmentList,
    KnowledgeAssessmentShow,
} from "@/components/Resources/knowledge-assessment";

type CloudinaryFile = {
    asset_id: string;
    secure_url: string;
};

type SignData = {
    timestamp: string;
    signature: string;
    cloud_name: string;
    api_key: string;
    folder: string;
};

type ProductParams = {
    product_image: {
        rawFile: File;
    };
    contents: {
        image: {
            title: string;
            url: string;
            rawFile: File;
        };
    }[];
};

type LessonParams = {
    video_url: {
        rawFile: File;
    };
};

type CourseParams = {
    thumbnail: {
        rawFile: File;
    };
};

const dataProvider = withLifecycleCallbacks(
    jsonServerProvider(`${baseUrl}/admin/api`),
    [
        {
            resource: "product",
            beforeSave: async (params: ProductParams) => {
                const signData: { data: SignData } = await axios.post(
                    `${baseUrl}/api/cloudinary/get-signed-url`,
                    {
                        folder: "/products",
                    }
                    // should send headers with correct authentications
                );

                const url = `https://api.cloudinary.com/v1_1/${signData.data.cloud_name}/auto/upload`;

                const uploaded_content_images = await Promise.all(
                    params.contents.map((_content) => {
                        const formData = new FormData();
                        formData.append("file", _content.image.rawFile);
                        formData.append("api_key", signData.data.api_key);
                        formData.append("timestamp", signData.data.timestamp);
                        formData.append("signature", signData.data.signature);
                        formData.append("folder", "/products");
                        return _content.image.rawFile
                            ? axios.post(url, formData)
                            : Promise.resolve({
                                  data: {
                                      secure_url: _content.image.url,
                                      asset_id: _content.image.title,
                                  },
                              });
                    })
                );

                let image: { data: CloudinaryFile } | null = null;

                if (params.product_image.rawFile) {
                    const formData = new FormData();
                    formData.append("file", params.product_image.rawFile);
                    formData.append("api_key", signData.data.api_key);
                    formData.append("timestamp", signData.data.timestamp);
                    formData.append("signature", signData.data.signature);
                    formData.append("folder", "/products");

                    image = await axios.post(url, formData);
                }

                return {
                    ...params,
                    product_image: image
                        ? {
                              src: image.data.secure_url,
                              title: image.data.asset_id,
                          }
                        : params.product_image,
                    contents: params.contents.map((_content, index) => ({
                        ..._content,
                        image: {
                            src: uploaded_content_images[index].data.secure_url,
                            title: uploaded_content_images[index].data.asset_id,
                        },
                    })),
                };
            },
        },
        {
            resource: "course",
            beforeSave: async (params: CourseParams) => {
                const signData: { data: SignData } = await axios.post(
                    `${baseUrl}/api/cloudinary/get-signed-url`,
                    {
                        folder: "/courses",
                    }
                    // should send headers with correct authentications
                );

                const url = `https://api.cloudinary.com/v1_1/${signData.data.cloud_name}/auto/upload`;

                let image: { data: CloudinaryFile } | null = null;

                if (params.thumbnail.rawFile) {
                    const formData = new FormData();
                    formData.append("file", params.thumbnail.rawFile);
                    formData.append("api_key", signData.data.api_key);
                    formData.append("timestamp", signData.data.timestamp);
                    formData.append("signature", signData.data.signature);
                    formData.append("folder", "/courses");

                    image = await axios.post(url, formData);
                }

                return {
                    ...params,
                    thumbnail: image
                        ? {
                              src: image.data.secure_url,
                              title: image.data.asset_id,
                          }
                        : params.thumbnail,
                };
            },
        },
        {
            resource: "lesson",
            beforeSave: async (params: LessonParams) => {
                const signData: { data: SignData } = await axios.post(
                    `${baseUrl}/api/cloudinary/get-signed-url`,
                    {
                        folder: "/lessons",
                    }
                    // should send headers with correct authentications
                );

                const url = `https://api.cloudinary.com/v1_1/${signData.data.cloud_name}/auto/upload`;

                let video: { data: CloudinaryFile } | null = null;

                if (params.video_url.rawFile) {
                    const formData = new FormData();
                    formData.append("file", params.video_url.rawFile);
                    formData.append("api_key", signData.data.api_key);
                    formData.append("timestamp", signData.data.timestamp);
                    formData.append("signature", signData.data.signature);
                    formData.append("folder", "/lessons");

                    video = await axios.post(url, formData);
                }

                return {
                    ...params,
                    video_url: video
                        ? {
                              src: video.data.secure_url,
                              title: video.data.asset_id,
                          }
                        : params.video_url,
                };
            },
        },
    ]
);

export default function Index() {
    return (
        <Admin dataProvider={dataProvider}>
            <Resource
                name="category"
                list={CategoryResourceList}
                create={CategoryResourceCreate}
                edit={CategoryResourceEdit}
                show={CategoryResourceShow}
            />
            <Resource
                name="product"
                list={ProductResourceList}
                create={ProductResourceCreate}
                edit={ProductResourceEdit}
                show={ProductResourceShow}
            />
            <Resource
                name="onsite-restocking-enquiry"
                list={OnsiteRestockingEnquiryList}
                show={OnsiteRestockingEnquiryShow}
            />
            <Resource
                name="onsite-course-booking-enquiry"
                list={OnsiteCourseBookingEnquiryList}
                show={OnsiteCourseBookingEnquiryShow}
            />
            {/* <Resource
                name="volunteer-enquiry"
                list={VolunteerEnquiryList}
                show={ShowGuesser}
            /> */}
            <Resource
                name="workplace-enquiry"
                list={WorkplaceEnquiryList}
                show={WorkplaceEnquiryShow}
            />
            <Resource
                name="course"
                create={CourseCreate}
                list={CourseList}
                show={CourseShow}
                edit={CourseEdit}
            />
            <Resource
                name="lesson"
                create={LessonCreate}
                list={LessonList}
                show={LessonShow}
                edit={LessonEdit}
            />
            <Resource
                name="knowledge_assessment"
                create={KnowledgeAssessmentCreate}
                list={KnowledgeAssessmentList}
                show={KnowledgeAssessmentShow}
                edit={KnowledgeAssessmentEdit}
            />
        </Admin>
    );
}
