import {
  Box,
  Typography,
  Card,
  CardContent,
  useTheme,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  Switch,
  Slider,
  Button,
  Chip,
} from '@mui/material';
import { useState } from 'react';

export function InputsPage() {
  const theme = useTheme();
  const [selectValue, setSelectValue] = useState('option1');
  const [radioValue, setRadioValue] = useState('option1');
  const [sliderValue, setSliderValue] = useState(30);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 2 }}>
          Input Components
        </Typography>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, mb: 2 }}>
          Form inputs with consistent styling, clear states (default, hover, focus, error, disabled), 
          and variants for different use cases.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label="Accessible" size="small" color="primary" />
          <Chip label="Multiple States" size="small" variant="outlined" />
          <Chip label="Form Validation" size="small" variant="outlined" />
        </Box>
      </Box>

      {/* Text Fields */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Text Fields
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Variants
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    label="Outlined (Default)"
                    variant="outlined"
                    fullWidth
                    placeholder="Enter text..."
                  />
                  <TextField
                    label="Filled"
                    variant="filled"
                    fullWidth
                    placeholder="Enter text..."
                  />
                  <TextField
                    label="Standard"
                    variant="standard"
                    fullWidth
                    placeholder="Enter text..."
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  States
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    label="Default"
                    variant="outlined"
                    fullWidth
                    placeholder="Normal state"
                  />
                  <TextField
                    label="With Helper Text"
                    variant="outlined"
                    fullWidth
                    helperText="This is helper text"
                  />
                  <TextField
                    label="Error State"
                    variant="outlined"
                    fullWidth
                    error
                    helperText="This field has an error"
                  />
                  <TextField
                    label="Disabled"
                    variant="outlined"
                    fullWidth
                    disabled
                    value="Cannot edit"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Select */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Select / Dropdown
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Basic Select
                </Typography>
                <FormControl fullWidth>
                  <InputLabel>Choose an option</InputLabel>
                  <Select
                    value={selectValue}
                    label="Choose an option"
                    onChange={(e) => setSelectValue(e.target.value)}
                  >
                    <MenuItem value="option1">Option 1</MenuItem>
                    <MenuItem value="option2">Option 2</MenuItem>
                    <MenuItem value="option3">Option 3</MenuItem>
                    <MenuItem value="option4">Option 4</MenuItem>
                  </Select>
                </FormControl>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Select States
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormControl fullWidth>
                    <InputLabel>With Helper Text</InputLabel>
                    <Select label="With Helper Text" value="option1">
                      <MenuItem value="option1">Option 1</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl fullWidth error>
                    <InputLabel>Error State</InputLabel>
                    <Select label="Error State" value="">
                      <MenuItem value="">None</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl fullWidth disabled>
                    <InputLabel>Disabled</InputLabel>
                    <Select label="Disabled" value="option1">
                      <MenuItem value="option1">Option 1</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Checkboxes and Radio */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Checkboxes & Radio Buttons
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Checkboxes
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <FormControlLabel
                    control={<Checkbox defaultChecked />}
                    label="Checked"
                  />
                  <FormControlLabel
                    control={<Checkbox />}
                    label="Unchecked"
                  />
                  <FormControlLabel
                    control={<Checkbox indeterminate />}
                    label="Indeterminate"
                  />
                  <FormControlLabel
                    control={<Checkbox disabled />}
                    label="Disabled"
                  />
                  <FormControlLabel
                    control={<Checkbox defaultChecked disabled />}
                    label="Disabled Checked"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Radio Buttons
                </Typography>
                <RadioGroup value={radioValue} onChange={(e) => setRadioValue(e.target.value)}>
                  <FormControlLabel value="option1" control={<Radio />} label="Option 1" />
                  <FormControlLabel value="option2" control={<Radio />} label="Option 2" />
                  <FormControlLabel value="option3" control={<Radio />} label="Option 3" />
                  <FormControlLabel value="option4" control={<Radio />} label="Disabled" disabled />
                </RadioGroup>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Switches and Sliders */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Switches & Sliders
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Switches
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="Enabled"
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label="Disabled"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked color="secondary" />}
                    label="Secondary Color"
                  />
                  <FormControlLabel
                    control={<Switch disabled />}
                    label="Disabled Off"
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked disabled />}
                    label="Disabled On"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Sliders
                </Typography>
                <Box sx={{ px: 2 }}>
                  <Typography variant="caption" sx={{ mb: 1, display: 'block' }}>
                    Default Slider
                  </Typography>
                  <Slider
                    value={sliderValue}
                    onChange={(_, value) => setSliderValue(value as number)}
                    sx={{ mb: 3 }}
                  />
                  <Typography variant="caption" sx={{ mb: 1, display: 'block' }}>
                    With Marks
                  </Typography>
                  <Slider
                    defaultValue={50}
                    marks
                    step={10}
                    min={0}
                    max={100}
                    sx={{ mb: 3 }}
                  />
                  <Typography variant="caption" sx={{ mb: 1, display: 'block' }}>
                    Disabled
                  </Typography>
                  <Slider defaultValue={30} disabled />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Form Example */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
          Complete Form Example
        </Typography>
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
              Contact Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="First Name"
                  variant="outlined"
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Last Name"
                  variant="outlined"
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Email"
                  type="email"
                  variant="outlined"
                  fullWidth
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Country</InputLabel>
                  <Select label="Country" defaultValue="">
                    <MenuItem value="us">United States</MenuItem>
                    <MenuItem value="uk">United Kingdom</MenuItem>
                    <MenuItem value="ca">Canada</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={<Checkbox />}
                  label="I agree to the terms and conditions"
                />
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button variant="contained" size="large">
                    Submit
                  </Button>
                  <Button variant="outlined" size="large">
                    Cancel
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
