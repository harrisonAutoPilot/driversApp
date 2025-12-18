import React, {  ReactNode } from "react";
import { View } from "react-native";
import { Formik, FormikProps, FormikState } from "formik";


type Props<T> = {
    initialValues:T
    validationSchema: {}
    children: (arg: FormikProps<T>) => ReactNode
    onSubmit: (values: T, actions: {resetForm: (nextState?: Partial<FormikState<T>>) => void}) => void
}

const FormikValidator = <T,>({ children, initialValues, validationSchema, onSubmit } : Props<T>): JSX.Element => {
    return (
        <View>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={onSubmit}>

              {children}

            </Formik>
        </View>
    )
};

export default FormikValidator;