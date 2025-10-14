/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FileInput, useRecordContext } from "react-admin";

interface VideoPlayerFieldProps {
    source: string;
    label?: string;
}

export const VideoPlayerField = ({ source }: VideoPlayerFieldProps) => {
    const record = useRecordContext<any>();
    if (!record) return null;

    // Safely get nested value (e.g., "video_url.src")
    const url = source.split(".").reduce((acc, key) => acc?.[key], record) as
        | string
        | undefined;

    if (!url) {
        return <span>No video available</span>;
    }

    return (
        <video
            src={url}
            controls
            style={{
                width: "100%",
                maxWidth: "480px",
                borderRadius: 8,
                marginTop: 8,
            }}
        >
            Your browser does not support the video tag.
        </video>
    );
};

interface VideoInputProps {
    source: string;
    label?: string;
}

export const VideoInput: React.FC<VideoInputProps> = ({ source, label }) => {
    return (
        <FileInput
            source={source}
            label={label || "Upload Video"}
            accept={{ "video/*": [] }} // ✅ correct type
            multiple={false}
        >
            <VideoPreviewField source="src" />
        </FileInput>
    );
};

const VideoPreviewField = ({ source }: { source: string }) => {
    const record = useRecordContext();

    if (!record) return null;

    // For File objects (before upload) or URLs (after upload)
    const url =
        typeof record[source] === "string"
            ? record[source]
            : record[source]?.rawFile
            ? URL.createObjectURL(record[source].rawFile)
            : undefined;

    if (!url) return <span>No video selected</span>;

    return (
        <video
            src={url}
            controls
            style={{
                width: "100%",
                maxWidth: 480,
                borderRadius: 8,
                marginTop: 8,
                background: "#000",
            }}
        />
    );
};
