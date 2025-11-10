import { useState } from 'react';
import {
  Button,
  TextInput,
  PasswordInput,
  TextArea,
  Select,
  MultiSelect,
  Autocomplete,
  Checkbox,
  Switch,
  Badge,
  Avatar,
  Loader,
  ActionIcon,
  AlertBanner,
  Modal,
  Tabs,
  Progress,
  Stepper,
  NumberInput,
  Menu,
  MenuItem,
  NavLink,
  Indicator,
  Burger,
  UnstyledButton,
  Grid,
  Drawer,
  toast,
  Notifications,
  Dropzone,
  CheckmarkIcon,
  CloseIcon,
  InfoIcon,
  WarningIcon,
  PlusIcon,
  SendIcon,
  UploadIcon,
} from '@clearcompany/clearco-ui';

export function ComponentsPage() {
  const [modalOpened, setModalOpened] = useState(false);
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [checked, setChecked] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(false);
  const [textValue, setTextValue] = useState('');
  const [textValue2, setTextValue2] = useState('');
  const [textValue3, setTextValue3] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [selectValue, setSelectValue] = useState<string | null>(null);
  const [multiSelectValue, setMultiSelectValue] = useState<string[]>([]);
  const [numberValue, setNumberValue] = useState<number | string>('');
  const [textAreaValue, setTextAreaValue] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [burgerOpened, setBurgerOpened] = useState(false);
  const [checked2, setChecked2] = useState(true);
  const [switchChecked2, setSwitchChecked2] = useState(false);
  const [tabValue, setTabValue] = useState<string | null>('tab1');

  const selectData = [
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' },
    { value: 'svelte', label: 'Svelte' },
  ];

  const showToast = () => {
    toast({
      title: 'Notification',
      message: 'This is a toast notification!',
      autoClose: 3000,
    });
  };

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem' }}>
      <Notifications />
      
      {/* Header */}
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, margin: '0 0 1rem 0' }}>
          Component Library
        </h1>
        <p style={{ fontSize: '1.125rem', color: '#868e96', margin: 0 }}>
          Explore our comprehensive collection of production-ready React components built with ClearCo UI.
          All components are built with TypeScript and accessibility in mind.
        </p>
      </div>

      {/* Content Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        
        {/* Buttons & Actions */}
        <div id="buttons" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Buttons & Actions</h2>
            
            <ComponentDemo title="Button Variants" description="Three main button variants for different levels of emphasis">
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary Button</Button>
                <Button variant="tertiary">Tertiary Button</Button>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Button Sizes" description="Two size options for different contexts">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <Button size="standard">Standard Size</Button>
                <Button size="slim">Slim Size</Button>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Button States" description="Various button states including loading and disabled">
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Button>Normal</Button>
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
                <Button fullWidth>Full Width</Button>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Button Radius" description="Square or rounded corners">
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Button radiusVariant="rounded">Rounded</Button>
                <Button radiusVariant="square">Square</Button>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Button with Adornments" description="Add icons to enhance button meaning">
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Button leftAdornment={<CheckmarkIcon size={16} />}>
                  With Left Icon
                </Button>
                <Button rightAdornment={<CheckmarkIcon size={16} />}>
                  With Right Icon
                </Button>
                <Button leftAdornment={<PlusIcon size={16} />}>
                  Add New
                </Button>
                <Button rightAdornment={<SendIcon size={16} />}>
                  Send Message
                </Button>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Action Icons" description="Icon buttons for compact interfaces">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <ActionIcon variant="filled" color="blue" aria-label="Check">
                  <CheckmarkIcon size={16} />
                </ActionIcon>
                <ActionIcon variant="light" color="red" aria-label="Close">
                  <CloseIcon size={16} />
                </ActionIcon>
                <ActionIcon variant="outline" color="green" aria-label="Info">
                  <InfoIcon size={16} />
                </ActionIcon>
                <ActionIcon variant="subtle" aria-label="Warning">
                  <WarningIcon size={16} />
                </ActionIcon>
                <ActionIcon variant="transparent" aria-label="Plus">
                  <PlusIcon size={16} />
                </ActionIcon>
                <ActionIcon variant="default" aria-label="Upload">
                  <UploadIcon size={16} />
                </ActionIcon>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Action Icon Sizes">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <ActionIcon size="xs" variant="filled" aria-label="Extra small">
                  <InfoIcon size={12} />
                </ActionIcon>
                <ActionIcon size="sm" variant="filled" aria-label="Small">
                  <InfoIcon size={14} />
                </ActionIcon>
                <ActionIcon size="md" variant="filled" aria-label="Medium">
                  <InfoIcon size={16} />
                </ActionIcon>
                <ActionIcon size="lg" variant="filled" aria-label="Large">
                  <InfoIcon size={20} />
                </ActionIcon>
                <ActionIcon size="xl" variant="filled" aria-label="Extra large">
                  <InfoIcon size={24} />
                </ActionIcon>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Unstyled Button" description="Button without default styles for custom implementations">
              <UnstyledButton onClick={() => alert('Clicked!')} style={{ padding: '0.5rem 1rem', border: '2px dashed #ccc', borderRadius: '4px' }}>
                Click me (unstyled)
              </UnstyledButton>
            </ComponentDemo>

            <ComponentDemo title="Burger Menu Icon" description="Animated hamburger menu icon">
              <Burger 
                opened={burgerOpened} 
                onClick={() => setBurgerOpened(!burgerOpened)} 
                aria-label="Toggle menu"
              />
            </ComponentDemo>
        </div>

        {/* Form Inputs */}
        <div id="inputs" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Form Inputs</h2>

            <ComponentDemo title="Text Input" description="Standard text input with various configurations">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 400 }}>
                <TextInput
                  label="Email"
                  value={textValue}
                  onChange={(e) => setTextValue(e.target.value)}
                  placeholder="Enter your email"
                />
                <TextInput
                  label="With Icon"
                  value={textValue2}
                  onChange={(e) => setTextValue2(e.target.value)}
                  placeholder="Search..."
                  leftSection={<CheckmarkIcon size={16} />}
                />
                <TextInput
                  label="With Error"
                  value={textValue3}
                  onChange={(e) => setTextValue3(e.target.value)}
                  placeholder="Invalid input"
                  error="This field is required"
                />
                <TextInput
                  label="With Description"
                  value=""
                  onChange={() => {}}
                  placeholder="Enter value"
                  description="This is a helpful description"
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Text Input Variants">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 400 }}>
                <TextInput
                  label="Standard"
                  value=""
                  onChange={() => {}}
                  placeholder="Standard variant"
                  variant="standard"
                />
                <TextInput
                  label="Outlined"
                  value=""
                  onChange={() => {}}
                  placeholder="Outlined variant"
                  variant="outlined"
                />
                <TextInput
                  label="Filled"
                  value=""
                  onChange={() => {}}
                  placeholder="Filled variant"
                  variant="filled"
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Password Input" description="Secure password input with visibility toggle">
              <div style={{ maxWidth: 400 }}>
                <PasswordInput
                  label="Password"
                  placeholder="Enter password"
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Text Area" description="Multi-line text input">
              <div style={{ maxWidth: 400 }}>
                <TextArea
                  label="Description"
                  value={textAreaValue}
                  onChange={(e) => setTextAreaValue(e.target.value)}
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Number Input" description="Input for numeric values with increment/decrement">
              <div style={{ maxWidth: 400 }}>
                <NumberInput
                  label="Quantity"
                  value={numberValue}
                  onChange={setNumberValue}
                  min={0}
                  max={100}
                  placeholder="Enter a number"
                />
              </div>
            </ComponentDemo>
        </div>

        {/* Selection Controls */}
        <div id="selections" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Selection Controls</h2>

            <ComponentDemo title="Select" description="Single selection dropdown">
              <div style={{ maxWidth: 400 }}>
                <Select
                  label="Choose a framework"
                  placeholder="Select one"
                  data={selectData}
                  value={selectValue}
                  onChange={setSelectValue}
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Multi Select" description="Multiple selection with tags">
              <div style={{ maxWidth: 400 }}>
                <MultiSelect
                  label="Choose frameworks"
                  placeholder="Select multiple"
                  data={selectData}
                  value={multiSelectValue}
                  onChange={(val) => setMultiSelectValue(val || [])}
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Autocomplete" description="Input with autocomplete suggestions">
              <div style={{ maxWidth: 400 }}>
                <Autocomplete
                  label="Search framework"
                  placeholder="Type to search"
                  data={['React', 'Vue', 'Angular', 'Svelte']}
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Checkbox" description="Standard checkboxes for binary choices">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Checkbox
                  label="I agree to terms and conditions"
                  checked={checked}
                  onChange={(e) => setChecked((e.target as HTMLInputElement).checked)}
                />
                <Checkbox 
                  label="Checked checkbox" 
                  checked={checked2} 
                  onChange={(e) => setChecked2((e.target as HTMLInputElement).checked)} 
                />
                <Checkbox 
                  label="Indeterminate state" 
                  checked={false} 
                  onChange={() => {}}
                  indeterminate
                />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Switch" description="Toggle switches for on/off states">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <Switch
                  label="Enable notifications"
                  checked={switchChecked}
                  onChange={(e) => setSwitchChecked((e.target as HTMLInputElement).checked)}
                />
                <Switch 
                  label="Another switch" 
                  checked={switchChecked2} 
                  onChange={(e) => setSwitchChecked2((e.target as HTMLInputElement).checked)} 
                />
                <Switch 
                  label="With description" 
                  description="This is a helpful description"
                  checked={false} 
                  onChange={() => {}} 
                />
              </div>
            </ComponentDemo>
        </div>

        {/* Feedback & Status */}
        <div id="feedback" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Feedback & Status</h2>

            <ComponentDemo title="Badges" description="Labels and tags for status and categorization">
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Badge>Default</Badge>
                <Badge variant="light" color="info">Light Info</Badge>
                <Badge variant="outline" color="success">Success</Badge>
                <Badge variant="filled" color="error">Error</Badge>
                <Badge variant="filled" color="warning">Warning</Badge>
                <Badge size="lg">Large</Badge>
                <Badge size="sm">Small</Badge>
                <Badge circle>99+</Badge>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Badge with Sections">
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Badge leftSection={<CheckmarkIcon size={12} />}>With Left Icon</Badge>
                <Badge rightSection={<CloseIcon size={12} />}>With Right Icon</Badge>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Alert Banner" description="Important messages and notifications">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <AlertBanner 
                  title="Success" 
                  variant="success" 
                  headingVariant="h4"
                  onClose={() => {}}
                >
                  Your changes have been saved successfully!
                </AlertBanner>
                <AlertBanner 
                  title="Information" 
                  variant="info" 
                  headingVariant="h4"
                  onClose={() => {}}
                >
                  Here is some useful information for you.
                </AlertBanner>
                <AlertBanner 
                  title="Warning" 
                  variant="warning" 
                  headingVariant="h4"
                  onClose={() => {}}
                >
                  Please review this before proceeding.
                </AlertBanner>
                <AlertBanner 
                  title="Error" 
                  variant="error" 
                  headingVariant="h4"
                  onClose={() => {}}
                >
                  An error occurred. Please try again.
                </AlertBanner>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Loader" description="Loading indicators">
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <Loader size="sm" />
                <Loader size="md" />
                <Loader size="lg" />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Progress" description="Progress bars for tracking completion">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem', color: '#666' }}>25% Complete</div>
                  <Progress value={25} ariaLabel="25% complete" />
                </div>
                <div>
                  <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem', color: '#666' }}>50% Complete</div>
                  <Progress value={50} ariaLabel="50% complete" />
                </div>
                <div>
                  <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem', color: '#666' }}>75% Complete</div>
                  <Progress value={75} ariaLabel="75% complete" />
                </div>
                <div>
                  <div style={{ marginBottom: '0.5rem', fontSize: '0.875rem', color: '#666' }}>100% Complete</div>
                  <Progress value={100} ariaLabel="100% complete" />
                </div>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Indicator" description="Notification badges and indicators">
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <Indicator>
                  <Avatar alt="User avatar" />
                </Indicator>
                <Indicator color="red" label="5">
                  <ActionIcon size="lg" aria-label="Notifications">
                    <InfoIcon size={20} />
                  </ActionIcon>
                </Indicator>
                <Indicator color="green" label="New">
                  <div style={{ padding: '1rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', width: 100, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    Content
                  </div>
                </Indicator>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Toast Notifications" description="Temporary notifications">
              <Button onClick={showToast}>
                Show Toast Notification
              </Button>
            </ComponentDemo>
        </div>

        {/* Overlays & Dialogs */}
        <div id="overlays" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Overlays & Dialogs</h2>

            <ComponentDemo title="Modal" description="Modal dialogs for focused interactions">
              <div>
                <Button onClick={() => setModalOpened(true)}>Open Modal</Button>
                <Modal
                  opened={modalOpened}
                  onClose={() => setModalOpened(false)}
                  title="Modal Title"
                >
                  <p>This is a modal dialog. You can put any content here.</p>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <Button variant="secondary" onClick={() => setModalOpened(false)}>
                      Cancel
                    </Button>
                    <Button onClick={() => setModalOpened(false)}>
                      Confirm
                    </Button>
                  </div>
                </Modal>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Drawer" description="Side panels for navigation or content">
              <div>
                <Button onClick={() => setDrawerOpened(true)}>Open Drawer</Button>
                <Drawer
                  opened={drawerOpened}
                  onClose={() => setDrawerOpened(false)}
                  title="Drawer Title"
                  position="right"
                >
                  <div style={{ padding: '1rem' }}>
                    <p>This is a drawer component. Perfect for side panels and navigation.</p>
                    <Button onClick={() => setDrawerOpened(false)} fullWidth>
                      Close Drawer
                    </Button>
                  </div>
                </Drawer>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Menu" description="Dropdown menus with actions">
              <Menu>
                <Menu.Target>
                  <ActionIcon variant="filled" size="lg" aria-label="Menu">
                    <InfoIcon size={20} />
                  </ActionIcon>
                </Menu.Target>
                <Menu.Dropdown>
                  <MenuItem leftAdornment={<CheckmarkIcon size={16} />}>
                    Edit
                  </MenuItem>
                  <MenuItem leftAdornment={<InfoIcon size={16} />}>
                    Profile
                  </MenuItem>
                  <MenuItem leftAdornment={<WarningIcon size={16} />}>
                    Settings
                  </MenuItem>
                  <Menu.Divider />
                  <MenuItem color="error" leftAdornment={<CloseIcon size={16} />}>
                    Delete
                  </MenuItem>
                </Menu.Dropdown>
              </Menu>
            </ComponentDemo>
        </div>

        {/* Navigation */}
        <div id="navigation" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Navigation</h2>

            <ComponentDemo title="Tabs" description="Tabbed navigation for organizing content">
              <Tabs value={tabValue} onChange={setTabValue}>
                <Tabs.List>
                  <Tabs.Tab value="tab1">Tab 1</Tabs.Tab>
                  <Tabs.Tab value="tab2">Tab 2</Tabs.Tab>
                  <Tabs.Tab value="tab3">Tab 3</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="tab1">
                  <div style={{ padding: '1rem' }}>
                    <p>Content for Tab 1</p>
                  </div>
                </Tabs.Panel>
                <Tabs.Panel value="tab2">
                  <div style={{ padding: '1rem' }}>
                    <p>Content for Tab 2</p>
                  </div>
                </Tabs.Panel>
                <Tabs.Panel value="tab3">
                  <div style={{ padding: '1rem' }}>
                    <p>Content for Tab 3</p>
                  </div>
                </Tabs.Panel>
              </Tabs>
            </ComponentDemo>

            <ComponentDemo title="NavLink" description="Navigation links with active states">
              <div style={{ maxWidth: 300, border: '1px solid #dee2e6', borderRadius: '0.5rem', padding: '0.5rem' }}>
                <NavLink label="Dashboard" leftSection={<InfoIcon size={16} />} />
                <NavLink label="Profile" leftSection={<CheckmarkIcon size={16} />} />
                <NavLink label="Settings" leftSection={<InfoIcon size={16} />} active />
                <NavLink label="Notifications" leftSection={<WarningIcon size={16} />} />
              </div>
            </ComponentDemo>

            <ComponentDemo title="Stepper" description="Step indicator for multi-step processes">
              <div>
                <Stepper active={currentStep} onStepClick={setCurrentStep}>
                  <Stepper.Step label="Step 1" description="Create account">
                    <div style={{ padding: '1rem' }}>Step 1 content: Create your account</div>
                  </Stepper.Step>
                  <Stepper.Step label="Step 2" description="Verify email">
                    <div style={{ padding: '1rem' }}>Step 2 content: Verify your email</div>
                  </Stepper.Step>
                  <Stepper.Step label="Step 3" description="Complete profile">
                    <div style={{ padding: '1rem' }}>Step 3 content: Complete your profile</div>
                  </Stepper.Step>
                </Stepper>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                  <Button variant="secondary" onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}>
                    Previous
                  </Button>
                  <Button onClick={() => setCurrentStep(Math.min(2, currentStep + 1))}>
                    Next
                  </Button>
                </div>
              </div>
            </ComponentDemo>
        </div>

        {/* Layout & Containers */}
        <div id="layout" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Layout & Containers</h2>

            <ComponentDemo title="Grid" description="Responsive grid system">
              <Grid>
                <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
                  <div style={{ padding: '1rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                    Column 1
                  </div>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
                  <div style={{ padding: '1rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                    Column 2
                  </div>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
                  <div style={{ padding: '1rem', border: '1px solid #dee2e6', borderRadius: '0.5rem', textAlign: 'center', backgroundColor: '#f8f9fa' }}>
                    Column 3
                  </div>
                </Grid.Col>
              </Grid>
            </ComponentDemo>

            <ComponentDemo title="App Shell" description="Application layout structure">
              <div style={{ padding: '1rem', backgroundColor: '#f8f9fa', border: '1px solid #dee2e6', borderRadius: '0.5rem' }}>
                <p style={{ marginBottom: '1rem', color: '#495057' }}>
                  AppShell provides a responsive application layout structure with header, navbar, aside, footer, and main content areas.
                </p>
                <p style={{ margin: 0, color: '#495057', fontSize: '0.875rem' }}>
                  <strong>Note:</strong> Due to its fixed positioning, AppShell cannot be properly demonstrated in a contained demo. 
                  See the main layout of this site for a live example of AppShell in action.
                </p>
              </div>
            </ComponentDemo>
        </div>

        {/* Data Display */}
        <div id="data-display" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Data Display</h2>

            <ComponentDemo title="Avatar" description="User avatars with various sizes and styles">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <Avatar alt="User avatar" />
                <Avatar alt="User avatar small" size="sm" />
                <Avatar alt="User avatar large" size="lg" />
                <Avatar alt="User avatar extra large" size="xl" />
                <Avatar alt="User John Doe" color="blue">JD</Avatar>
                <Avatar alt="User Alice Brown" color="red">AB</Avatar>
                <Avatar alt="User Sam Smith" color="green">SS</Avatar>
              </div>
            </ComponentDemo>

            <ComponentDemo title="Avatar Group" description="Multiple avatars displayed together">
              <Avatar.Group>
                <Avatar alt="User 1" color="blue">AB</Avatar>
                <Avatar alt="User 2" color="red">CD</Avatar>
                <Avatar alt="User 3" color="green">EF</Avatar>
                <Avatar alt="User 4" color="purple">GH</Avatar>
              </Avatar.Group>
            </ComponentDemo>
        </div>

        {/* File Upload */}
        <div id="upload" style={{ scrollMarginTop: '6rem' }}>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>File Upload</h2>

            <ComponentDemo title="Dropzone" description="Drag and drop file upload area">
              <Dropzone
                onDrop={(files) => console.log('Accepted files:', files)}
                onReject={(files) => console.log('Rejected files:', files)}
                maxSize={3 * 1024 ** 2}
              >
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <UploadIcon size={48} />
                  </div>
                  <div style={{ fontSize: '1.125rem', fontWeight: 500 }}>
                    Drag files here or click to select
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#868e96', marginTop: '0.5rem' }}>
                    Files should not exceed 3MB
                  </div>
                </div>
              </Dropzone>
            </ComponentDemo>
        </div>
      </div>
    </div>
  );
}

interface ComponentDemoProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

function ComponentDemo({ title, description, children }: ComponentDemoProps) {
  return (
    <div style={{ 
      marginBottom: '2rem',
      border: '1px solid #dee2e6',
      borderRadius: '0.5rem',
      overflow: 'hidden'
    }}>
      <div style={{ 
        padding: '0.75rem 1rem',
        backgroundColor: '#f8f9fa',
        borderBottom: '1px solid #dee2e6',
      }}>
        <div style={{ fontWeight: 600 }}>{title}</div>
        {description && (
          <div style={{ fontSize: '0.875rem', color: '#666', marginTop: '0.25rem' }}>
            {description}
          </div>
        )}
      </div>
      <div style={{ padding: '1.5rem' }}>
        {children}
      </div>
    </div>
  );
}
