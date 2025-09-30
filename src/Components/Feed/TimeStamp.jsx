import React from "react";
import useTimeAgo from '../../utils/dateConverter'

const TimeStamp = ({ item }) => {
    const timeAgo = useTimeAgo(item.snippet.publishedAt); // Hook inside a separate component
    console.log("timeAgo-->", timeAgo)
    return (
        <span> {timeAgo}</span>
    );
};
export default TimeStamp