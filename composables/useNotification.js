import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function useNotification() {
    const getNotification = () =>
        new Promise(async (resolve, reject) => {
            try {
                const response = await useFetchApi(`/notification`, {
                    method: "GET",
                });
                resolve(
                    response.status
                        ? response
                        : {
                            ...response,
                            errors: response.errors
                                ? convertErrorMsgHandler(response.errors)
                                : undefined,
                        }
                );
            } catch (error) {
                reject(error);
            }
        });

    const markNotificationAsRead = (id) =>
        new Promise<any>(async (resolve, reject) => {
            try {
                const response = await useFetchApi(`/read/${id}`, {
                    method: "GET",
                });
                resolve(
                    response.status
                        ? response
                        : {
                            ...response,
                            errors: response.errors
                                ? convertErrorMsgHandler(response.errors)
                                : undefined,
                        }
                );
            } catch (error) {
                reject(error);
            }
        });

    const markAllNotificationsAsRead = () =>
        new Promise(async (resolve, reject) => {
            try {
                const response = await useFetchApi(`/read_all`, {
                    method: "GET",
                });
                resolve(
                    response.status
                        ? response
                        : {
                            ...response,
                            errors: response.errors
                                ? convertErrorMsgHandler(response.errors)
                                : undefined,
                        }
                );
            } catch (error) {
                reject(error);
            }
        });

    return {
        getNotification,
        markNotificationAsRead,
        markAllNotificationsAsRead
    };
}