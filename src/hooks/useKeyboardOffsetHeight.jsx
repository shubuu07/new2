import React from "react";
import { Keyboard } from "react-native";

export default function useKeyboardOffsetHeight() {
    const [keyboardOffsets, setkeyboardOffsets] = React.useState(0);

    React.useEffect(() => {

        const keyboardDidShowAndroidListener = Keyboard.addListener(
            "keyboardDidShow",
            (event) => {
                setkeyboardOffsets(event.endCoordinates.height);
            }
        );

        const keyboardDidHideAndroidListener = Keyboard.addListener(
            "keyboardDidHide",
            () => {
                setkeyboardOffsets(0);
            }
        );

        const keyboardWillShowIOSListener = Keyboard.addListener(
            "keyboardWillShow",
            (event) => {
                setkeyboardOffsets(event.endCoordinates.height);
            }
        );

        const keyboardWillHideIOSListener = Keyboard.addListener(
            "keyboardWillHide",
            () => {
                setkeyboardOffsets(0);
            }
        );

        return () => {
            keyboardDidShowAndroidListener.remove();
            keyboardDidHideAndroidListener.remove();
            keyboardWillShowIOSListener.remove();
            keyboardWillHideIOSListener.remove();
        };

    }, []);

    return  keyboardOffsets
}
