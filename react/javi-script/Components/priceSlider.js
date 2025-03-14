import { useCallback } from "react";
import Slider from "@mui/material/Slider";
import Box from '@mui/material/Box';

export default function PriceSlider({ min, max, priceRange, setPriceRange}) {

    // Handle slider change
    const handleSliderChange = useCallback((_, newValue) => {
        setPriceRange(newValue); // newValue = [minValue, maxValue]
    }, []);

    return (
        <Box sx={{ width: 100/100 }}>
            <Slider
                value={priceRange}
                min={min}
                max={max}
                onChange={handleSliderChange}
                valueLabelDisplay="auto"
                getAriaValueText={(value) => `$${value}`}
                disableSwap
            />
        </Box>
    );
}
