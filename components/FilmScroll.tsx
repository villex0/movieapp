import { Animated, Image, View } from "react-native";

export function FilmScroll({ scrollX }: { scrollX: Animated.Value }) {
    const translateX = scrollX.interpolate({
        inputRange: [0, 300],
        outputRange: [0, -90], // hitaampi liike
        extrapolate: "extend",
    });

    return (
        <View
            style={{
                width: "100%",
                height: 120,
                overflow: "visible",
                backgroundColor: "transparent",
                marginTop: 0,
            }}
        >
            <Animated.View
                style={{
                    flexDirection: "row",
                    transform: [{ translateX }],
                }}
            >
                <Image
                    source={require("@/assets/images/filmscroll.png")}
                    style={{ width: 600, height: 140 }}
                />
                <Image
                    source={require("@/assets/images/filmscroll.png")}
                    style={{ width: 600, height: 140 }}
                />
                <Image
                    source={require("@/assets/images/filmscroll.png")}
                    style={{ width: 600, height: 140 }}
                />
            </Animated.View>
        </View>
    );
}
