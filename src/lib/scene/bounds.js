import * as THREE from 'three'

// Reused for every mesh, so measuring the model creates no garbage
const partBox = new THREE.Box3()
const instanceMatrix = new THREE.Matrix4()

// The box around everything that is drawn, including every copy of an
// InstancedMesh (Box3.setFromObject only measures the first copy)
export function computeRenderableBounds(object) {
	const box = new THREE.Box3().makeEmpty()

	object.updateWorldMatrix(true, true)
	object.traverseVisible((child) => addMeshBounds(box, child))

	return box.isEmpty() ? new THREE.Box3().setFromObject(object) : box
}

// The box around the visible meshes in a list
export function getVisibleBox(meshes) {
	const box = new THREE.Box3()

	for (const mesh of meshes) if (mesh.visible) box.expandByObject(mesh)

	return box
}

function addMeshBounds(box, mesh) {
	const geometry = mesh.isMesh ? mesh.geometry : null

	if (!geometry) return
	if (!geometry.boundingBox) geometry.computeBoundingBox()
	if (!geometry.boundingBox) return
	if (mesh.isInstancedMesh) addInstanceBounds(box, mesh)
	else
		box.union(
			partBox.copy(geometry.boundingBox).applyMatrix4(mesh.matrixWorld),
		)
}

function addInstanceBounds(box, mesh) {
	if (!mesh.count || !mesh.instanceMatrix) return

	for (let index = 0; index < mesh.count; index += 1) {
		mesh.getMatrixAt(index, instanceMatrix)
		instanceMatrix.premultiply(mesh.matrixWorld)
		box.union(
			partBox
				.copy(mesh.geometry.boundingBox)
				.applyMatrix4(instanceMatrix),
		)
	}
}
