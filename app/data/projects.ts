export type ProjectArea = "cloud" | "ai" | "embedded" | "hardware" | "apps";

export type ProjectPost = { title: string; url: string; date?: string };

export const projectsData: {
  title: string;
  area: ProjectArea;
  featured?: boolean;
  posts?: ProjectPost[];
  duration?: string;
  associatedWith?: string;
  description: string;
  skills: string[];
  images?: string[];
  link?: string;
}[] = [
  {
    title: "K8s Network DaemonSet Scanner & Spidermap",
    area: "cloud",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Designed a DaemonSet to continuously scan the network quality of every service and pod across a Kubernetes cluster. Generates a real-time spidermap for visualizing service topology and debugging connectivity, latency, and health of services from the internet.",
    skills: ["Kubernetes", "DaemonSet", "Network Observability", "Azure AKS", "Go", "Prometheus"],
    images: ["/images/projects/k8s-network-daemonset-scanner.svg"]
  },
  {
    title: "K8s Network Optimization DaemonSet",
    area: "cloud",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Optimized a DaemonSet for network performance in large-scale production-grade Kubernetes clusters. Tuned kernel networking parameters, reduced inter-pod latency, and improved throughput across hundreds of nodes in Sitecore's production AKS environment.",
    skills: ["Kubernetes", "DaemonSet", "Network Optimization", "Azure AKS", "Linux Kernel", "Performance Tuning"],
    images: ["/images/projects/k8s-network-optimization-daemonset.svg"]
  },
  {
    title: "AKS & Flux Upgrades — 65+ Production Clusters",
    area: "cloud",
    duration: "2025 - 2026",
    associatedWith: "Sitecore",
    description: "Orchestrated rolling upgrades of 65+ production Kubernetes clusters from AKS 1.31 → 1.33 with Flux 2.6.x in 2025, and from AKS 1.33 → 1.34 with Flux 2.7.x in 2026. Maintained zero-downtime delivery across Sitecore's global multi-cluster estate.",
    skills: ["Azure AKS", "Flux CD", "Kubernetes", "GitOps", "Azure", "Cluster Management"],
    images: ["/images/projects/aks-cluster-upgrades.svg"]
  },
  {
    title: "K8s Cluster Provisioning — Sitecore Contenthub, XM Cloud & Shared Services",
    area: "cloud",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Provisioned and configured dedicated Kubernetes clusters on Azure AKS for Sitecore Contenthub, XM Cloud, and shared services platforms. Handled namespace design, RBAC, networking policies, ingress, and GitOps bootstrapping with Flux.",
    skills: ["Azure AKS", "Kubernetes", "Flux CD", "Sitecore", "Helm", "GitOps", "RBAC"],
    images: ["/images/projects/k8s-cluster-provisioning-sitecore.svg"]
  },
  {
    title: "Azure Resource Provisioning for Clusters & Automations",
    area: "cloud",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Created and managed Azure resources supporting Kubernetes clusters and various automation workloads, including Virtual Networks, Managed Identities, Azure Automation Accounts, DNS zones, and monitoring infrastructure across multiple subscriptions.",
    skills: ["Microsoft Azure", "Azure AKS", "Azure Networking", "Azure Automation", "Terraform", "IaC"],
    images: ["/images/projects/azure-resource-provisioning.svg"]
  },
  {
    title: "Quota Prediction AI Agent",
    area: "ai",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Built a hybrid AI agent that combines mathematical time-series forecasting (statistical models, trend analysis) with LLM-based reasoning to predict Azure quota consumption. Provides proactive alerts and recommendations before quota limits are breached in production clusters.",
    skills: ["Azure OpenAI", "Python", "LLM", "Agentic AI", "Time-Series", "Azure Quota API", "Mathematical Modelling"],
    images: ["/images/projects/quota-prediction-ai-agent.svg"]
  },
  {
    title: "JIRA Automation — Orphaned Azure Resource Detection",
    area: "cloud",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Developed an automation pipeline that scans Azure subscriptions for orphaned or unattached resources (unlinked disks, unused IPs, detached NICs, stale resource groups). Automatically creates structured JIRA tickets with resource metadata and cost impact for engineering teams to act on.",
    skills: ["Python", "Azure Resource Graph", "JIRA API", "Azure Automation", "Cloud Cost Optimization", "Azure"],
    images: ["/images/projects/jira-orphaned-azure-automation.svg"]
  },
  {
    title: "Unified Prometheus Exporters Repository",
    area: "cloud",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Consolidated cloud platform-specific Prometheus exporters (AKS node metrics, Azure service metrics, Flux health, custom SLI exporters) into a single unified repository. Standardized exporter configuration, Helm chart deployment, and Grafana dashboard integration across all Sitecore clusters.",
    skills: ["Prometheus", "Grafana", "Kubernetes", "Helm", "Azure Monitor", "Go", "Observability"],
    images: ["/images/projects/unified-prometheus-exporters.svg"]
  },
  {
    title: "Quota Exporter — Rust Rewrite",
    area: "cloud",
    duration: "2026",
    associatedWith: "Sitecore",
    description: "Ported the Azure quota exporter to Rust, cutting memory use by 82% and nearly doubling scan speed.",
    skills: ["Rust", "Prometheus", "Azure", "Performance"],
    images: ["/images/projects/quota-exporter-rust.svg"]
  },
  {
    title: "Infrastructure Security — Wiz Rollout & CVE Remediation",
    area: "cloud",
    duration: "2026",
    associatedWith: "Sitecore",
    description: "Deploying Wiz scanners and migrating infrastructure services to WizOS. Led patching of AKS node pools, kernels, servers and VMs for a wave of recent CVEs, planning and running the CAB approvals for each change and advising the security team on infrastructure security decisions.",
    skills: ["Wiz", "Vulnerability Management", "Azure AKS", "Linux", "Change Management"],
    images: ["/images/projects/infra-security-wiz.svg"]
  },
  {
    title: "IaC with Terraform — Azure Infrastructure & Migration",
    area: "cloud",
    duration: "2025 - Present",
    associatedWith: "Sitecore",
    description: "Adopted Infrastructure-as-Code using Terraform and Terraform Cloud (TFC) to provision and manage Azure resources including Subscriptions, Service Principals, Key Vaults, VNets, and RBAC. Led migration of manually created legacy resources into Terraform state with import workflows and drift detection.",
    skills: ["Terraform", "Terraform Cloud", "Microsoft Azure", "HCL", "IaC", "Azure Key Vault", "RBAC", "GitOps"],
    images: ["/images/projects/iac-terraform-azure.svg"]
  },
  {
    title: "KubeSage — AI SRE & FinOps Agent for Kubernetes",
    area: "ai",
    featured: true,
    duration: "Oct 2026 - Present",
    description: "An AI SRE team for Kubernetes. Allocates cluster cost by namespace, workload and team; right-sizes workloads from 30 days of usage, adds proactive KEDA autoscaling and picks cheaper node SKUs; and diagnoses live incidents with small-model sub-agents and a larger reasoning model. Every fix ships as a reviewable git commit, and a cost-aware router meters each model call. Deployable with Helm, Argo CD or Flux. Built for the Meta Global AI Developer Hackathon.",
    skills: ["Python", "Kubernetes", "KEDA", "Agentic AI", "LLM", "Helm", "FinOps"],
    images: ["/images/projects/kubesage.svg"],
    link: "https://github.com/manupawickramasinghe/kubesage"
  },
  {
    title: "XDNA1 NPU Suite — Ubuntu Support for AMD Ryzen AI NPUs",
    area: "ai",
    featured: true,
    duration: "Oct 2026 - Present",
    description: "Tooling for the first-generation AMD XDNA NPU (Ryzen 8000G) on Ubuntu: a C++ telemetry header, an NPU panel for btop, a Rust TUI monitor, a staged XRT installer, and a daemon that runs face-embedding models on the NPU for Frigate (ArcFace at 127 ms p50). Passed a 10-minute burn test with 6.3M runs and zero errors on a Ryzen 5 8600G.",
    skills: ["Rust", "C++", "Linux", "AMD XDNA", "XRT", "Edge AI"],
    images: ["/images/projects/xdna1-npu-suite.svg"],
    link: "https://github.com/manupawickramasinghe/xdna1-ubuntu-suite"
  },
  {
    title: "Frigate Android",
    area: "apps",
    duration: "May 2026 - Present",
    description: "Native Android NVR viewer and recorder for Frigate cameras: live RTSP viewing, on-device motion detection ported from Frigate, motion-triggered recording to local storage, full YAML configuration and a small HTTP API, all in a foreground service with no cloud dependency. Derives stream counts and frame rates from the device's hardware at runtime so it runs on old phones and tablets.",
    skills: ["Kotlin", "Jetpack Compose", "Android", "RTSP", "Frigate NVR"],
    images: ["/images/projects/frigate-android.svg"],
    link: "https://github.com/Zektopic/frigate-android"
  },
  {
    title: "Android RTSP CCTV App",
    area: "apps",
    featured: true,
    duration: "Jan 2026 - Present",
    description: "Open-source Kotlin app that turns a spare Android phone into a private, standards-based security camera. Runs an RTSP server with hardware-accelerated H.264, H.265/HEVC and AV1, a web dashboard and HTTP API, on-device motion and person/animal detection with MediaPipe, and adaptive quality when the phone runs hot or low on battery. Works with VLC, OBS, Frigate, Home Assistant and any NVR — no cloud, no account. Released as v1.1.x, with 20 stars on GitHub.",
    skills: ["Kotlin", "Android", "RTSP", "MediaPipe", "Computer Vision", "Networking"],
    images: ["/images/projects/android-cctv-app.svg"],
    link: "https://github.com/Zektopic/RSTP-CCTV-App"
  },
  {
    title: "zekALS Android",
    area: "apps",
    duration: "Sep 2026 - Present",
    description: "Mobile companion to zekALS, an assistive communication system for people living with ALS. Message editor, phrase boards, offline speech with installed Android voices, single-switch scanning and large accessible controls, with language packs including Sinhala. An optional Vision build adds camera gaze input using MediaPipe on a C++/JNI core. No internet permission and no conversation logging.",
    skills: ["Java", "Android", "C++", "JNI", "MediaPipe", "Accessibility"],
    images: ["/images/projects/zekals-android.svg"],
    link: "https://github.com/Zektopic/zekals-android"
  },
  {
    title: "Sensyte ESM",
    area: "embedded",
    duration: "Jun 2026 - Present",
    associatedWith: "Sensyte",
    description: "Firmware and tooling for Sensyte ESM devices: ESP-IDF firmware for the ESP32-S3, a config access-point web UI, and an OTA update server on Cloudflare Pages with a browser USB flasher that provisions and recovers boards with no toolchain.",
    skills: ["ESP32-S3", "ESP-IDF", "OTA", "Web Serial", "Cloudflare Pages"],
    images: ["/images/projects/sensyte-esm.svg"]
  },
  {
    title: "BlueAudio Puck — ESP32 Bluetooth Audio Receiver",
    area: "embedded",
    duration: "Aug 2026",
    description: "Pocket-sized receiver that turns wired headphones wireless. An ESP32 runs as an A2DP sink with SBC decode, a five-band parametric EQ and AVRCP control, and outputs I²S audio to a PCM5102A DAC and headphone amp. Includes an OLED status screen, Li-po battery gauge, frequency scaling and deep sleep on idle. Built on ESP-IDF v5.5.",
    skills: ["ESP32", "ESP-IDF", "Bluetooth A2DP", "I2S", "DSP", "C"],
    images: ["/images/projects/blueaudio-puck.svg"],
    link: "https://github.com/Zektopic/esp32-blue-audio-puck"
  },
  {
    title: "Luckfox Pico Max — NPU Edge Camera & ESP32-C6 Wi-Fi",
    area: "ai",
    duration: "Oct 2026 - Present",
    description: "Edge camera platform on the Luckfox Pico Max (RV1106). Benchmarked its NPU with RKNN (YOLOv5 at 640 in 81 ms) alongside the hardware H.264/H.265 encoder (1296p at 39 fps). Turned an ESP32-C6 SuperMini into an ESP-Hosted-Linux Wi-Fi/BLE co-processor over SDIO, giving the board a native wlan0, with firmware, device tree, kernel module and a watchdog boot service; soak-tested for nearly two hours with zero Wi-Fi drops.",
    skills: ["Embedded Linux", "RKNN", "NPU", "ESP32-C6", "SDIO", "Device Tree"],
    images: ["/images/projects/luckfox-esp-hosted.svg"],
    link: "https://github.com/Zektopic/luckfox-esp-hosted"
  },
  {
    title: "Solar + SuperCap IOT sensors",
    area: "embedded",
    duration: "May 2025 - Sep 2025",
    description: "Design and implement Agrisensors/Industrial sensors that work in intense environment conditions with Solar power. Uses deep sleep for ultra-low power operation. Open-source project sponsored by VolfPack Energy.",
    skills: ["C (Programming Language)", "ESP32 Microcontrollers", "KiCAD", "Solar Power", "IoT"],
    images: ["/images/projects/solar-supercap-iot-sensors.svg"]
  },
  {
    title: "ESP32 Web Debugger (Pure ESP-IDF)",
    area: "embedded",
    duration: "Jun 2025 - Present",
    description: "Web-based GPIO, PWM, oscilloscope, UART and I2C debugger plus a hardware benchmark suite (CPU, RAM, flash, crypto, RTOS, Wi-Fi) for the ESP32 family, written in pure ESP-IDF v5.3 with no Arduino. One source tree builds for every Wi-Fi capable ESP32 variant and adapts the UI and benchmarks to each chip's capabilities.",
    skills: ["ESP-IDF", "ESP32", "C", "Embedded Web Server", "FreeRTOS"],
    images: ["/images/projects/esp32-web-debugger.svg"],
    link: "https://github.com/Zektopic/esp32-web-debugger-IDF"
  },
  {
    title: "STM32 Solar GSM AgriSensor",
    area: "embedded",
    duration: "May 2025",
    description: "Open-source, solar-powered agricultural sensor built on an STM32 Blue Pill and a SIM800L GSM module. DIP-switch-selected sensors (temperature, humidity, soil moisture, gas), periodic and averaged SMS reports stamped with network time, remote control by SMS, and flash-emulated persistent counters for low-power field deployments.",
    skills: ["STM32", "C++", "GSM", "IoT", "Low Power"],
    images: ["/images/projects/stm32-solar-gsm-sensor.svg"],
    link: "https://github.com/manupawickramasinghe/stm32-solar-gsm-sensor"
  },
  {
    title: "Li-Ion BMS",
    area: "hardware",
    duration: "Jan 2025 - Aug 2025",
    associatedWith: "Renewaa Energy",
    description: "Design and develop the hardware and firmware for a microcontroller-based Battery Management System (BMS) for lithium-ion battery packs used in electric vehicles.",
    skills: ["STM32", "Electronic Engineering", "KiCAD", "Firmware"],
    images: ["/images/projects/li-ion-bms.svg"]
  },
  {
    title: "STM32 CAN Bridge",
    area: "embedded",
    duration: "Mar 2025 - May 2025",
    associatedWith: "Renewaa Energy",
    description: "Designed a CAN bridge to mask and translate CAN messages from automotive components (BMS, Headunit, Odometer). Includes JTAG-based firmware flashing and dumping using OPENOCD and STlink.",
    skills: ["STM32", "KiCAD", "OpenOCD", "CAN Bus", "Automotive"],
    images: ["/images/projects/stm32-can-bridge.svg"],
    link: "https://github.com/Zektopic"
  },
  {
    title: "DevOps Architecture",
    area: "cloud",
    duration: "Dec 2024 - Jan 2026",
    associatedWith: "Renewaa Energy",
    description: "Creating and developing highly automated CI/CD pipelines and tests for all software and embedded programmes within our GitHub organisation. Deploy web apps and services using pipelines to GoDaddy, EC2 instances, building Docker images for K8s expansion, and automated testing pipelines. Cut development and deployment times from days to minutes.",
    skills: ["DevOps", "Amazon Web Services (AWS)", "Docker", "GitHub Actions", "Terraform", "Vercel"],
    images: ["/images/projects/devops-architecture.svg"]
  },
  {
    title: "Wifi Roller Gate Controller",
    area: "embedded",
    duration: "Mar 2025",
    description: "Designed and built a WiFi-enabled roller gate controller using ESP32, enabling remote operation via a web UI. Includes prototype hardware and custom firmware.",
    skills: ["Arduino", "ESP32 Microcontrollers", "WiFi", "Embedded C", "KiCAD"],
    images: ["/images/projects/wifi-roller-gate-controller.svg"]
  },
  {
    title: "ESP32-H2 Supermini KiCad Library & Zigbee Sensor Board",
    area: "hardware",
    featured: true,
    duration: "Feb 2025 - Mar 2025",
    description: "KiCad symbol, footprint and 3D-model library for the ESP32-H2 Supermini module (Thread, Zigbee and Matter), with 25 stars on GitHub, plus a universal low-power Zigbee sensor board built on it in KiCad 9.",
    skills: ["KiCAD", "PCB Design", "ESP32-H2", "Zigbee", "Open Source Hardware"],
    images: ["/images/projects/esp32-h2-supermini-kicad.svg"],
    link: "https://github.com/Zektopic/esp32-h2-supermini-kicad"
  },
  {
    title: "Variable Power Supply",
    area: "hardware",
    duration: "Oct 2024 - Jan 2025",
    description: "Designed a variable power supply with a 0–48V range at up to 6A, plus fixed power terminals at 12V, 5V and 3.3V (up to 3A) using off-the-shelf components.",
    skills: ["Electronic Engineering", "KiCAD", "PCB Design"],
    images: ["/images/projects/variable-power-supply.svg"]
  },
  {
    title: "Govi.Ai Containerization and Clustering",
    area: "cloud",
    duration: "Oct 2024 - Dec 2024",
    associatedWith: "Azend Technologies",
    description: "Containerised the Govi.ai stack (backend, frontend, database and MQTT broker) and ran it on AWS EKS, with images managed in GitHub Registry and AWS ECR. Cut infrastructure cost by about 30%.",
    skills: ["Containerization", "DevOps", "Amazon Web Services (AWS)", "Kubernetes", "EKS"],
    images: ["/images/projects/govi-ai-containerization.svg"]
  },
  {
    title: "Govi.ai Web App Deployment Pipeline",
    area: "cloud",
    duration: "Aug 2024 - Nov 2024",
    associatedWith: "Azend Technologies",
    description: "Pipeline handling the deployment of the Govi.ai Admin and Auth Web Apps on EC2 instances. Automates environment setup, application deployment, and health monitoring on EC2.",
    skills: ["DevOps", "Amazon Web Services (AWS)", "Jenkins", "Node.js"],
    images: ["/images/projects/govi-ai-web-app-pipeline.svg"],
    link: "https://github.com/Zektopic"
  },
  {
    title: "Terraform EC2 Deployment Pipeline",
    area: "cloud",
    duration: "Aug 2024 - Nov 2024",
    associatedWith: "Azend Technologies",
    description: "Automates deployment of EC2 instances using Terraform. Includes configuration of Elastic IPs, boot volumes, and URL setup on Route 53.",
    skills: ["Jenkins", "DevOps", "Terraform", "Amazon Web Services (AWS)"],
    images: ["/images/projects/terraform-ec2-pipeline.svg"],
    link: "https://github.com/Zektopic"
  },
  {
    title: "IOT Sensors - Govi.ai",
    area: "embedded",
    duration: "Feb 2024 - Jul 2024",
    associatedWith: "Azend Technologies",
    description: "Designed and developed IoT sensors for detecting Methane, CO2 levels, and power monitoring. Custom PCB design and firmware for field deployment.",
    skills: ["Electronics", "C (Programming Language)", "KiCAD", "ESP32", "IoT"],
    images: ["/images/projects/iot-sensors-govi-ai.svg"]
  },
  {
    title: "IOT Power Monitor",
    area: "hardware",
    duration: "May 2024 - Jul 2024",
    description: "ESP8266-based IoT energy meter using HLW8012 for real-time power monitoring. Custom PCB designed in KiCAD.",
    skills: ["KiCAD", "Electronics", "ESP8266", "IoT", "Energy Monitoring"],
    images: ["/images/projects/iot-power-monitor.svg"],
    link: "https://github.com/ManupaKDU/ESP8266-HLW8012-Simple-Switch-"
  },
  {
    title: "Modbus Shield - ESP8266",
    area: "hardware",
    duration: "May 2024 - Jun 2024",
    description: "Open-source RS485/Modbus shield for NodeMCU Amica. Designed for capturing RS485 data from BMS, inverters, and other industrial applications.",
    skills: ["KiCAD", "Electronics", "RS485", "Modbus", "ESP8266"],
    images: ["/images/projects/modbus-shield-esp8266.svg"],
    link: "https://github.com/ManupaKDU/ESP8266-RS485-Shield"
  },
  {
    title: "Inverter & BMS Protocols, Decoded",
    area: "embedded",
    duration: "2024 - Present",
    description: "Community reference for the communication protocols of battery management systems and hybrid inverters (Seplos, Pylontech, JK, Daly, BYD and more): frame formats, field tables, scaling and captured frames over RS485, CAN and BLE, with each page marked as verified against real frames, vendor-documented or community-sourced.",
    skills: ["RS485", "CAN Bus", "Modbus", "BLE", "BMS", "Reverse Engineering"],
    images: ["/images/projects/inverter-bms-decoded.svg"],
    link: "https://github.com/Zektopic/Inverter-BMS-Decoded"
  },
  {
    title: "Universal Datalogger",
    area: "hardware",
    duration: "Jul 2023 - Dec 2025",
    description: "Ongoing project to develop a universal datalogger that receives data over RS485, RS232, and CAN, safely uploads to the cloud, and stores locally on SD card. ESP32-S3 based with OLED display.",
    skills: ["KiCAD", "Electronics", "ESP32", "RS485", "CAN Bus"],
    images: ["/images/projects/universal-datalogger.svg"],
    link: "https://github.com/manupawickramasinghe/ESP32S3-mini-DATALOGGER"
  },
  {
    title: "Edge Computing using FPGA with Neural Networks",
    area: "ai",
    duration: "Feb 2023 - Feb 2024",
    associatedWith: "General Sir John Kotelawala Defence University",
    description: "Implemented an edge computing device using Kria KV260 FPGAs with deployed neural networks for general-purpose applications (object recognition, speech recognition, NLP). Optimized for low power, high performance, and low latency.",
    skills: ["C++", "Field-Programmable Gate Arrays (FPGA)", "Machine Learning", "Vitis AI", "Computer Vision"],
    images: ["/images/projects/edge-computing-fpga.svg"]
  },
  {
    title: "KDU TRANSMISSION",
    area: "apps",
    duration: "Jul 2022 - Apr 2024",
    associatedWith: "General Sir John Kotelawala Defence University",
    description: "Official e-magazine and blog for IEEE ComSoc KDU. Maintained and modified the website using HTML, CSS, and JavaScript.",
    skills: ["Web Development", "HTML", "CSS", "JavaScript"],
    images: ["/images/projects/kdu-transmission.svg"]
  },
  {
    title: "ESP32S3 Devkit",
    area: "hardware",
    duration: "Jul 2023 - Jan 2024",
    associatedWith: "General Sir John Kotelawala Defence University",
    description: "ESP32-S3 MINI Devkit designed in KiCAD. Compatible with Mini, Micro, and USB-C ports. Intended as a foundation for a global datalogger platform.",
    skills: ["KiCAD", "Electronics", "PCB Design", "ESP32"],
    images: ["/images/projects/esp32s3-devkit.svg"],
    link: "https://github.com/manupawickramasinghe/ESP32S3-DEVKIT-MINI"
  },
  {
    title: "IOT BMS Datalogger",
    area: "embedded",
    duration: "Oct 2022 - Apr 2023",
    associatedWith: "Vega Innovations",
    description: "Developed an ESP32-based IoT datalogger using ESP-IDF 4.4 with MQTT, OTA updates, RTC, SPIFFS, RS485, and CAN for BMS data transmission. Reverse-engineered RS485 communication for a specific BMS brand.",
    skills: ["ESP32 Microcontrollers", "Electronic Engineering", "C++", "MQTT", "RS485"],
    images: ["/images/projects/iot-bms-datalogger.svg"]
  },
  {
    title: "EduMora Android App",
    area: "apps",
    duration: "Jun 2022 - Mar 2023",
    associatedWith: "University of Moratuwa",
    description: "Developed an Android app using Flutter as part of the 2nd year Software Project (Team Hackstone). Companion app for the web-based Hasthiya LMS site, featuring quiz pages, course navigation, and interactive UI.",
    skills: ["Flutter", "Dart", "Android", "Git"],
    images: ["/images/projects/edumora-android-app.svg"],
    link: "https://github.com/manupawickramasinghe/LMS-Hasthiya-IT-Team-Hackstone"
  },
  {
    title: "WEB: GENESIZ",
    area: "apps",
    duration: "Aug 2022 - Dec 2022",
    associatedWith: "General Sir John Kotelawala Defence University",
    description: "Designed the official web page for the Genesiz event held by the ERIC society of KDU.",
    skills: ["Web Development", "HTML", "CSS", "JavaScript"],
    images: ["/images/projects/web-genesiz.svg"]
  },
  {
    title: "Futuristic Smart Study Table",
    area: "hardware",
    duration: "Aug 2021 - Jun 2022",
    associatedWith: "University of Moratuwa",
    description: "1st Year ICT project — a smart study table to maximize student comfort. Features automated lighting, fan control, and alerts using ATMEGA32 microcontroller. Designed in Proteus, KiCAD, and AtmelStudio.",
    skills: ["Microcontrollers", "C (Programming Language)", "KiCAD", "Proteus", "ATMEGA32"],
    images: ["/images/projects/smart-study-table.svg"]
  },
  {
    title: "Bluetooth Switch Converter",
    area: "embedded",
    duration: "Feb 2022 - May 2022",
    associatedWith: "General Sir John Kotelawala Defence University",
    description: "Commercial project to convert existing light switches to Bluetooth-controllable switches for special-abled users, without rewiring. Built with Arduino Nano, designed in EasyEDA and modeled in SOLIDWORKS.",
    skills: ["C++", "Arduino", "Bluetooth", "EasyEDA", "SOLIDWORKS"],
    images: ["/images/projects/bluetooth-switch-converter.svg"]
  },
  {
    title: "SLIR Robotics Projects",
    area: "embedded",
    duration: "Oct 2021 - Mar 2022",
    description: "Advanced robotics course projects including an obstacle-avoiding robot, water control system, mini goods transporter (conveyor + pneumatics), elevator control system, and home automation system.",
    skills: ["Electronic Engineering", "Git", "Arduino", "C Programming"],
    images: ["/images/projects/slir-robotics.svg"],
    link: "https://github.com/manupawickramasinghe/SLIRCODE_Final"
  },
  {
    title: "LPSherlock - Gas Leakage Detector",
    area: "hardware",
    duration: "Nov 2021 - Feb 2022",
    associatedWith: "General Sir John Kotelawala Defence University",
    description: "Individual design project — a liquid petroleum gas leakage detector that automates a gas removal system when leakage is detected. Uses MQ-2 gas sensor with Arduino UNO.",
    skills: ["Arduino", "Electronic Engineering", "Proteus", "KiCAD", "C Programming"],
    images: ["/images/projects/lpsherlock-gas-detector.svg"]
  },
  {
    title: "RuView Human Sensing System",
    area: "ai",
    description: "WiFi-based real-time pose estimation system. ESP32-S3 firmware, containerized Rust sensing server, and Kubernetes deployment for scalable inference.",
    skills: ["ESP32", "Rust", "Kubernetes", "Computer Vision", "WiFi"],
    images: ["/images/projects/ruview-human-sensing.svg"]
  },
  {
    title: "Energy Meter Dataloggers (ESP32S3)",
    area: "embedded",
    description: "ESP32S3-based energy meter datalogger supporting RS485, WiFi, Ethernet, LoRa, and 4G connectivity. Built using ESP-IDF framework for robust field deployment.",
    skills: ["ESP32", "ESP-IDF", "RS485", "LoRa", "4G", "C Programming"],
    images: ["/images/projects/energy-meter-dataloggers.svg"]
  },
  {
    title: "Eye-Tracking Communication Software",
    area: "ai",
    description: "Assistive technology software for eye-tracking-based communication, featuring calibration UI, AI-driven predictive text models, and accessible interface design.",
    skills: ["Python", "Computer Vision", "AI/ML", "Accessibility", "UI Design"],
    images: ["/images/projects/eye-tracking-communication.svg"]
  }
];

export const featuredPosts = [
  {
    date: "Recent",
    content: "I was privileged to be invited to conduct mock interviews for the junior batch (Intake 39) of Electronics and Telecommunication Engineering students at KDU.\n\nA big thank you to the juniors, organizers and the faculty for the invitation and for prioritizing this essential professional development. I wish all the students the very best in their careers!",
    engagement: { likes: 119, comments: 1 }
  },
  {
    date: "Recent",
    content: "Ever tried installing a custom Ubuntu WSL distribution directly from an .iso file? Wanted to install the newest distro in WSL but still not available?\n\nIt's a journey with more twists and turns than you'd expect. I decided to document the entire process—from the initial failures with 7-Zip to the successful method of extracting, packaging, and repairing the filesystem. This deep dive covers the \"why\" behind each step, not just the \"how.\"\n\nBlog Link: Beyond the Microsoft Store: How to Build a Custom WSL Distribution from an Ubuntu 25.04 ISO",
    tags: ["#WSL", "#WindowsSubsystemForLinux", "#Ubuntu", "#DevOps", "#CommandLine"],
    engagement: { likes: 16, comments: 3 },
    link: "https://zektopic.blogspot.com"
  },
  {
    date: "Recent",
    content: "Ever had to share your project to your friend, coworkers but only had it in local host?\n\nCreating Cloudflare Tunnels to redirect localhost to the public web is the easiest/fastest way to do so.\n\n- Random URL is generated for Testing,\n- Permanent URL Solution requires Domain Access from Cloudflare Dashboard.\n\nAt least now you don't have to compromise your security or mess around with VPNs and expensive VPSes to get your project going.",
    tags: ["#cloudflare", "#cloud", "#saas", "#diy"],
    engagement: { likes: 35 }
  },
  {
    date: "Recent",
    content: "I made a Hardware Monitor for RK3528 in Rust 🦀!\n\nAnd a Linux service to automatically convert my HEVC Videos into H264 for my Plex server. As Plex Doesn't use Hardware Acceleration I used RKMPP + FFMPEG for the conversion.\n\nNow I can monitor my Plex server and enjoy :D",
    tags: ["#linux", "#oss", "#rust"],
    engagement: { likes: 23, comments: 4 }
  },
  {
    date: "Recent",
    content: "OPEN SOURCE Low power Agrisensors for Sri Lanka!\n\nSupercapacitor Based Sensor unit, capable of handling the harsh conditions of the climates in Sri Lanka. (No swelling of Lithium battery and no fire hazard)\n\nThank you VolfPack Energy for sponsoring this open-source project, empowering the OSS community of SL.",
    tags: ["#solar", "#supercapacitor", "#volfpack", "#electronics", "#opensource", "#agriculture", "#diy"],
    engagement: { likes: 49, comments: 3 }
  }
];
