import { RadioButtonChecked, RadioButtonUnchecked } from "@mui/icons-material";
import { Button } from "@mui/material";

const CustomRadioButton: React.FC<{
    text: string;
    selectedValue: string;
    name: "All" | "Male" | "Female";
    onClick: Function;
  }> = ({ text, name, onClick, selectedValue }) => {
    return (
      <Button
        startIcon={
          name === selectedValue ? (
            <RadioButtonChecked />
          ) : (
            <RadioButtonUnchecked />
          )
        }
        variant="outlined"
        onClick={() => onClick(name)}
      >
        {text}
      </Button>
    );
  };


  export default CustomRadioButton