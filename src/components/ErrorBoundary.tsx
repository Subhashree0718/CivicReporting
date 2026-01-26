import React, { Component, ErrorInfo, ReactNode } from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from "react-native";

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export default class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error, errorInfo: null };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Uncaught error:", error, errorInfo);
        this.setState({ errorInfo });
    }

    public render() {
        if (this.state.hasError) {
            return (
                <SafeAreaView style={styles.container}>
                    <Text style={styles.title}>Something went wrong.</Text>
                    <ScrollView style={styles.scrollView}>
                        <Text style={styles.label}>Error:</Text>
                        <Text style={styles.errorText}>{this.state.error?.toString()}</Text>
                        {this.state.errorInfo && (
                            <>
                                <Text style={styles.label}>Stack Trace:</Text>
                                <Text style={styles.stackText}>
                                    {this.state.errorInfo.componentStack}
                                </Text>
                            </>
                        )}
                    </ScrollView>
                </SafeAreaView>
            );
        }

        return this.props.children;
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        paddingTop: 50,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#d32f2f",
    },
    scrollView: {
        width: "100%",
    },
    label: {
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 10,
        marginBottom: 5,
        color: "#333",
    },
    errorText: {
        fontSize: 14,
        color: "#d32f2f",
        fontFamily: "monospace",
        backgroundColor: "#ffebee",
        padding: 10,
        borderRadius: 5,
    },
    stackText: {
        fontSize: 12,
        color: "#555",
        fontFamily: "monospace",
        backgroundColor: "#f5f5f5",
        padding: 10,
        borderRadius: 5,
    },
});
