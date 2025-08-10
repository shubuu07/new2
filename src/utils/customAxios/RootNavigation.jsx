import { createNavigationContainerRef, CommonActions } from "@react-navigation/native";

export const navigationRef = createNavigationContainerRef();

export function navigate(routeName, params) {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(CommonActions.navigate({ name: routeName, params }));
    }
}

export function resetAndNavigate(routeName) {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(
            CommonActions.reset({
                index: 0,
                routes: [{ name: routeName }],
            })
        );
    }
}

export function goBack() {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(CommonActions.goBack());
    }
}

// New replace method
export function replace(routeName, params) {
    if (navigationRef.isReady()) {
        navigationRef.dispatch(CommonActions.replace(routeName, params));
    }
}

export function prepareNavigation() {
    return navigationRef.isReady();
}
