import * as React from 'react';
import { View, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { Surface, TextInput, IconButton, useTheme } from 'react-native-paper';



const NotesButton = () => {
    const { colors } = useTheme();
    const [note, setNote] = React.useState('');
    const inputFocusRef = React.useRef(null);

    const handlFocusNote = () => {
        if (inputFocusRef.current) {
            inputFocusRef.current.focus();
        }
    };

    return (
        <TouchableWithoutFeedback onPress={handlFocusNote}> 
            <Surface style={styles.surface} elevation={2}>
                <TextInput
                    ref={inputFocusRef}
                    value={note}
                    onChangeText={setNote}
                    placeholder="Нотатки..."
                    mode="flat"
                    multiline={false} 
                    activeUnderlineColor="transparent"
                    underlineColor="transparent"
                    style={styles.textInput} 
                    contentStyle={styles.textInputContent}
                />
                
                <View style={styles.actionsContainer} onStartShouldSetResponder={() => true}>
                    <IconButton 
                        icon="checkbox-marked-outline"
                        size={22} 
                        iconColor={colors.onSurfaceVariant} 
                        onPress={() => console.log('Список')} 
                        style={styles.iconButton}
                    />
                    <IconButton 
                        icon="palette-outline" 
                        size={22} 
                        iconColor={colors.onSurfaceVariant}
                        onPress={() => console.log('Рисунок')} 
                        style={styles.iconButton}
                    />
                    <IconButton 
                        icon="image-outline" 
                        size={22} 
                        iconColor={colors.onSurfaceVariant}
                        onPress={() => console.log('Фото')} 
                        style={styles.iconButton}
                    />
                </View>
            </Surface>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    surface: {
        flexDirection: 'row', 
        alignItems: 'center', 
        backgroundColor: '#fff', 
        borderRadius: 8, 
        minHeight: 50,
        marginHorizontal: 10,
        marginVertical: 5,
        paddingRight: 4,
        borderWidth: 1,
        borderColor: '#e0e0e0',
        alignSelf: 'center', 
        width: 400, 
    },
    textInput: {
        flex: 1, 
        backgroundColor: 'transparent',
        justifyContent: 'center',
    },
    textInputContent: {
        fontSize: 16,
        paddingLeft: 16,
        paddingTop: 0, 
        paddingBottom: 0,
    },
    actionsContainer: {
        flexDirection: 'row', 
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconButton: {
        margin: 0, 
        width: 36, 
    },
});

export default NotesButton;








































