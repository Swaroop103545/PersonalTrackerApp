import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import InputField from "../components/InputField";
import { Colors } from "../utils/colors";
import { Formik } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { addGoal, Goal } from "../redux/slices/goalSlice";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { RootState } from "../redux/store/store";

const TemplateValidation = Yup.object().shape({
  goalName: Yup.string().required("Required"),
  metric: Yup.string().required("Required"),
  targetValue: Yup.number().required("Required"),
});

type Props = { refRBSheet: React.RefObject<RBSheet> };

export default function CustomBottomSheet({ refRBSheet }: Props) {
  const dispatch = useDispatch();
  const [deadlinePickerVisible, setDeadlinePickerVisible] = useState(false);
  const savedTemplates = useSelector((state: RootState) => state.goal.templates);

  const metricsOptions = ["Steps", "Calories", "Distance", "Time"];

  return (
    <RBSheet
      ref={refRBSheet}
      height={550}
      openDuration={250}
      closeOnDragDown
      closeOnPressMask
      customStyles={{ container: { borderTopLeftRadius: 20, borderTopRightRadius: 20 }, draggableIcon: { backgroundColor: "#ccc" } }}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Goal</Text>

        <Formik
          initialValues={{ goalName: "", goalDesc: "", metric: "", targetValue: "", currentValue: 0, deadline: new Date(), saveAsTemplate: false }}
          validationSchema={TemplateValidation}
          onSubmit={(values) => {
            const newGoal: Goal = {
              id: Date.now().toString(),
              goalName: values.goalName,
              goalDesc: values.goalDesc,
              metric: values.metric,
              targetValue: values.targetValue,
              currentValue: values.currentValue,
              deadline: values.deadline.toISOString(),
              saveAsTemplate: values.saveAsTemplate,
            };
            dispatch(addGoal(newGoal));
            refRBSheet.current?.close();
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
            <View>
              <InputField placeholder="Goal Name" value={values.goalName} onChangeText={handleChange("goalName")} onBlur={handleBlur("goalName")} error={touched.goalName && errors.goalName ? errors.goalName : ""} />
              <InputField placeholder="Description" value={values.goalDesc} onChangeText={handleChange("goalDesc")} onBlur={handleBlur("goalDesc")} />

              <View style={{ marginBottom: 12 }}>
                <Text>Select Metric</Text>
                <Picker selectedValue={values.metric} onValueChange={(v) => setFieldValue("metric", v)}>
                  <Picker.Item label="Select Metric" value="" />
                  {metricsOptions.map((m) => (<Picker.Item key={m} label={m} value={m} />))}
                </Picker>
              </View>

              <InputField placeholder="Target Value" value={values.targetValue} onChangeText={handleChange("targetValue")} keyboardType="numeric" />
              <InputField placeholder="Current Value" value={values.currentValue.toString()} onChangeText={(text) => setFieldValue("currentValue", Number(text))} keyboardType="numeric" />

              <TouchableOpacity onPress={() => setDeadlinePickerVisible(true)}>
                <Text>Deadline: {values.deadline.toDateString()}</Text>
              </TouchableOpacity>

              {deadlinePickerVisible && (
                <DateTimePicker value={values.deadline} mode="date" display="calendar" onChange={(_, selectedDate) => { setDeadlinePickerVisible(false); if (selectedDate) setFieldValue("deadline", selectedDate); }} />
              )}

              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 10 }}>
                <Text>Save as Template</Text>
                <Switch value={values.saveAsTemplate} onValueChange={(val) => setFieldValue("saveAsTemplate", val)} />
              </View>

              <TouchableOpacity onPress={handleSubmit} style={{ padding: 14, backgroundColor: Colors.primary, borderRadius: 12, marginTop: 10 }}>
                <Text style={{ color: "#fff", fontWeight: "600", textAlign: "center" }}>Save</Text>
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </ScrollView>
    </RBSheet>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 16, textAlign: "center" },
});
