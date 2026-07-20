from pathlib import Path


def load_dataset(dataset_path):
    """
    Reads all PDF resumes from the dataset.

    Returns:
        List of dictionaries:
        [
            {
                "category": "ACCOUNTANT",
                "path": "C:/.../1001.pdf"
            },
            ...
        ]
    """

    dataset = []

    dataset_path = Path(dataset_path)

    if not dataset_path.exists():
        print("Dataset folder not found!")
        return dataset

    # Search every category folder
    for category_folder in dataset_path.iterdir():

        if category_folder.is_dir():

            category = category_folder.name

            # Search every PDF inside the folder
            for pdf in category_folder.glob("*.pdf"):

                dataset.append({
                    "category": category,
                    "path": str(pdf)
                })

    return dataset